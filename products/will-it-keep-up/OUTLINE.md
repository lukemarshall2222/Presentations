# Will It Keep Up? *(working title)*
### Buttons, screens, flash and sensors, each with its one catch, and the sums that tell you whether the whole system works before you build it

*An outline for one video on Chapter 8, "Putting Together a System", of Elecia White,* Making Embedded Systems, *2nd ed. (O'Reilly, 2024): `material/Making-Embedded-Systems-2e.pdf`, PDF pp. 234–265. The printed page number is one less. Figures 8-1 to 8-10 were read from the rendered pages. Bracketed page tags are for the builder only. `check/check.py` checks the arithmetic (58 checks pass).*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

**Video (2026-12-17).** Rendered: 39 scenes, 17:48, voiced by Clyde on eleven_v4. The MP4 is `out/will-it-keep-up.mp4`, with `chapters.txt` and captions (`will-it-keep-up.srt`) beside it. The player page is `deck/index.html` and the storyboard is `storyboard/index.html` (its stills were deleted after the render).

- **It is standalone.** It assumes no other video and never mentions one. SPI and DMA get one line each.
- **It never points at its source.** Not "the book", "chapter", "section", "page", "figure", "the author" or "interview question". No forward references.
- **No people**, no named products, vendors, file systems or websites. A design pattern is named, but not who named it.
- **Nothing is compiled or run.** The sums were recomputed in Python, and slips in the source are corrected (Appendix A).
- **Short gaps between scenes,** about 0.6 s. **Four pause beats** (S1.3, S4.3, S6.6, S7.1), each with the 4-second countdown ring. Nothing else moves during a countdown.
- **One animation per slide,** written under its beat. No device is used twice, apart from the recurring elements below.
- **The world is a weaving mill,** where thread comes in at one end and cloth goes out at the other, and every machine has a speed. Crossing threads are a key matrix, stitches are pixels, pattern cards are glyphs, dye vats are flash sectors. Circuits, bytes and sums stay plain. No sewing and no quilts. Workers are drawn as small walking bobbins, never as people. Everything from the mill is tagged *illustration*.
- **The worked example is a heart monitor** made up for teaching. It is *not* a medical device, and nothing on screen is medical advice.

**Recurring elements** (not counted as devices)

| | Element | Meaning |
|---|---|---|
| R1 | **The thread** | Data. Gold when raw, teal once processed |
| R2 | **The mill plan** | A floor plan, bottom right, with each part of the system lighting up as it's explained |
| R3 | **The ledger slip** | A strip of paper where each sum is written, units included |
| R4 | **The countdown ring** | Pause beats only |

**Heavy effects, each used once for one meaning**

| Effect | Slide | Meaning |
|---|---|---|
| `burlap` | S1-2 | A grid of rows and columns as crossing threads |
| `dotGrid` | S3-1 | A picture built out of dots |
| `tear` | S3-5 | A screen caught between two pictures |
| `fractalNoise` | S4-6 | A patch of flash wearing thin |
| `linearProgressivePixelate` | S5-1 | A smooth signal turning into samples |
| `whiteBalance` | S5-3 | The room warming up, and the reading with it |

None is used by the other outlines of this group.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About 19 min: 9 parts, 39 beats, four 4 s pauses |
| **Audience** | Someone who has made a button, a screen or a sensor work alone, and now has to make them all work at once |
| **Thesis** | Each part has one awkward fact: keys share wires, screens need more bytes than you think, flash can't be overwritten, sensors bring noise. You can handle each. But a system is a flow of data, and it only works if every stage keeps up with the one before. That's a question for arithmetic, and you can answer it before anything is built |
| **One-line answer** | Follow the data, put a number on every link, and check the worst case |

**Terms, each explained once where it first appears**
- **Key matrix**, **ghost press**. **Segment**, **pixel**, **glyph**, **font**, **asset**.
- **Run-length encoding**, **tearing**. **Flyweight**, **factory**.
- **EEPROM**, **flash**, **sector**, **key-value store**, **wear levelling**. **Metadata**, **checksum**.
- **ADC**, **DAC**, **signal-to-noise ratio**.
- **Data-driven system**, **strategy**, **template**, **pipeline**, **latency**. **Bandwidth**.

**Palette.** Linen `#f1e9da` and mill brick `#7a3e30` on dusk `#1b1f2a`; raw gold `#d9a441`; processed teal `#3fa7a0`; machine iron `#68727f`; trouble `#d9485f`.

**On screen.** One sum at a time, always with units. Small **b** is bits, capital **B** is bytes, and a rate is always *per second*.

---

## S0. Cold open (~0.5 min) *[p. 234]*

**S0.1: It all worked yesterday**
- *On screen:* title, *Will It Keep Up?*; four ticks: *buttons ✓ screen ✓ storage ✓ sensor ✓*; then *together ?*

> The buttons work. The screen works. The storage works, and so does the sensor. You tested every one. Then you switch them all on together, and the thing stutters, loses data, and locks up. Nothing is broken. It just can't keep up. Let's take each of these parts, find its one awkward fact, and then do the sums that tell you, before you build it, whether the whole thing will run.

*Animation, slide S0-1 · First morning at the mill*
- Four machines on a dark mill floor. Each is started alone; it hums, gets a tick, and is switched off.
- Then one main lever starts all four. Gold thread runs from one to the next, goes slack here and tight there, and **snaps**. The loose end falls across the frame and lies in the shape of the title's question mark.

---

## S1. Buttons that share wires (~1.8 min) *[pp. 234–235, Figure 8-1]*

**S1.1: One wire each is too many**
- *On screen:* *12 keys: 12 wires* → *3 × 4 grid: 3 + 4 = 7 wires*.

> Start with buttons. The easy way is one wire each. But a number pad has twelve, and wires to a processor are precious. So put the buttons in a grid, three by four. Each one sits where a row crosses a column. Now you need three wires one way and four the other. Seven, instead of twelve. A keyboard saves far more.

*Animation, slide S1-1 · Threading the loom*
- Twelve buttons, each with its own thread to a small chip, in a tangle that covers the chip.
- The tangle is pulled out in one tug. The buttons line up, and seven straight threads are strung, four down and three across, with a button on every crossing.

**S1.2: Scan the rows**
- *On screen:* *1. pull one row low · 2. read the columns · 3. let it go · 4. next row*.

> To read the grid, the columns rest high. Pull one row low, and look at the columns. If a button on that row is pressed, its column gets pulled low too. Let that row go, and move on to the next. A pressed button is a row and a column that meet. You have to keep going round, many times a second, so this is normally done with polling.

*Animation, slide S1-2 · The shuttle and the crossing*
- Close on the grid as woven cloth: `burlap` gives the threads a weave. A **shuttle** runs along one row, which turns dark, then back along the next.
- A key is pressed. As the shuttle passes its row, one column turns dark as well, and a single stitch lights where the two dark threads cross: *row 2, column 3 → 6*.

**S1.3: Pause: how few wires?**
- *On screen:* *4 wires, each one able to drive, read, or let go*; the ring.

> Now a cleverer trick. Each wire can do three things: drive, listen, or let go completely. Take only four of them. One wire drives while the other three listen, and then they take turns. Put a button, with a diode, between each pair of wires, one for each direction. How many buttons can four wires tell apart? <gap 4>

*Animation, slide S1-3 · Four pegs*
- Four wooden pegs stand in a square. One thread is tied from the first peg to the second, with a small arrow on it, and another runs back with its arrow the other way. Then it's still.

**S1.4: Answer: twelve, and a catch**
- *On screen:* N² − N = 16 − 4 = **12**; *press several at once: ghosts*.

> Twelve: four wires, and each can drive three others. N squared minus N. The whole number pad fits on four wires. The name for that is Charlieplexing. Both tricks have the same catch. Press three keys at the corners of a square, and the current can sneak round and make it look as if you'd pressed the fourth. That's a ghost. Diodes fix it. And the same trick works the other way round, for lights.

*Animation, slide S1-4 · The fourth corner*
- The pegs fill with twelve arrowed threads, counted three to a peg.
- On the grid, three corner keys are pressed. A red thread creeps from one to the next, round three sides, and a pale fourth key sinks on its own. A small diode clips on, the thread can't turn back, and the key rises.

---

## S2. Seven lines make a digit (~1.1 min) *[pp. 235–237, Figure 8-2]*

**S2.1: A three isn't a 3**
- *On screen:* segments a to g; *3 = a b c d g*; with *a* as the lowest bit, `0x4F`; with *a* at the top, `0x79`.

> Next, show a number. The simplest display draws a digit with seven bars, named a to g. To show a three, light a, b, c, d and g. As a number, that's hex seventy-nine, or four F if your bars are wired in the opposite order. Either way, it isn't three. There's always a step that turns what you mean into what the display needs. Keep that in a table, in one place, so a new display means a new table and nothing else.

*Animation, slide S2-1 · Bars on a comb*
- A loom's **comb** lifts five of seven bars in the order a, b, c, d, g, and a 3 stands in the cloth.
- The bars' numbers slide out to the side into two rows of eight cells, one for each order, giving `0x79` and `0x4F`.

**S2.2: Eighty-one things, twenty-five wires**
- *On screen:* 17 + 8 × 7 + 8 = **81** → *buttons 4 + 5 = 9* · *screen 8 + 8 = 16* → **25**.

> Think of a pocket calculator. Seventeen buttons, eight digits of seven bars, eight decimal points: eighty-one things. Use grids for both. Nine wires do the buttons, with three places to spare, and sixteen do the display. But each digit is then lit only an eighth of the time. Go round quickly enough, at least thirty times a second, and nobody notices. To check for flicker, look just past the display. The corner of your eye is better at seeing it.

*Animation, slide S2-2 · Plate spinning*
- A calculator comes apart in mid-air, with its 81 parts laid out in rows, then folded into two grids with 25 threads.
- Eight digits stand on **spinning poles**. A hand keeps flicking each in turn; when it goes slowly, the early ones dim before it's back, and when it goes fast, all eight stay bright. A dial reads *30 times a second*.

---

## S3. Pictures made of dots (~3.0 min) *[pp. 237–242, Figures 8-3 to 8-6]*

**S3.1: From a letter to dots**
- *On screen:* *character → font → character map → bitmap → screen*.

> Seven bars can't write your name. So use a grid of dots: pixels. Any picture you put on the screen is called a glyph, and a set of glyphs for letters and numbers is a font. Follow a letter. The code says three. The font knows which table to look in, the table says where the picture is stored, and the picture says which dots to light. Keep those steps apart, and you can change the font without touching the code. And put a version number on the whole collection.

*Animation, slide S3-1 · Stitch by stitch*
- The seven-bar 3 unravels into loose thread. A plain cloth of `dotGrid` points appears, and stitches fill in row by row to make a rounder 3.
- Above it, four small drawers open in turn (*font, map, bitmap, screen*), each holding the number of the next drawer.

**S3.2: It's bigger than you think**
- *On screen:* *8 × 8, on or off: 8 B* · *8 × 8, 8 bits each: 64 B* · *a 62-character font: 496 B → about 4 KB* · *a 240 × 320 colour screen: 225 KB*.

> Now count. An eight by eight letter with each dot on or off takes eight bytes. Give each dot shades of grey, so that the edges look smooth, and it's sixty-four. A font of sixty-two characters goes from about half a kilobyte to about four. And a modest colour screen, two hundred and forty by three hundred and twenty, with three bytes a dot? Two hundred and twenty-five kilobytes, for one picture. That may be more memory than you've got.

*Animation, slide S3-2 · Bolts of cloth*
- Four **bolts of cloth** roll out along the floor, true to scale: a scrap, a handkerchief, a towel, and one that rolls out of the mill door and down the road, with the camera after it.
- On the scrap, a letter's jagged edge is softened with greys, and the scrap grows eight times longer to hold them.

**S3.3: Say it shorter**
- *On screen:* `WWWWBBWWW` → `W4 B2 W3`; *1 byte a dot: 9 → 6 B* · *3 bytes a dot: 27 → 12 B* · *1 bit a dot: no gain*.

> One way to shrink a picture is to stop repeating yourself. Instead of white, white, white, white, say white, four times. That's run-length encoding. Nine dots become three short notes. With three bytes a dot, twenty-seven bytes become twelve. But if each dot is only one bit, the notes cost more than the dots. It works for flat areas of colour, and it can make a photograph bigger.

*Animation, slide S3-3 · The weaver's shorthand*
- A row of nine stitches is folded along its colour changes, accordion-style, until three stitches are left, each with a small number pinned to it: 4, 2, 3.
- A speckled row tries the same and gets longer, with a number on every stitch.

**S3.4: Put the letter in its place**
- *On screen:* *1 the text · 2 the character · 3 its glyph · 4 where it goes · 5 copy into the buffer · 6 send the buffer*; *0, 0 is…?*

> To draw text, take one character at a time, find its glyph, work out where it goes, and copy its dots into a buffer. When the whole picture is ready, send it. Be careful with "where". On some screens, zero, zero is at the top left; on others, bottom left. And somebody may yet mount your screen upside down. Put the position sums in one function, so that there's only one place to turn it over.

*Animation, slide S3-4 · The frame turned over*
- A wooden **tapestry frame** takes letters one at a time from a tray, and each drops into place at its row and column, with the two numbers shown.
- The frame is lifted off, spun half a turn and hung again. The text is upside down, until one small dial, *position*, clicks round, and the letters right themselves.

**S3.5: Don't swap in the middle**
- *On screen:* *refresh: the screen reads the buffer, top to bottom* · *change it halfway: tearing*.

> The screen rereads its picture all the time, from top to bottom. Change the picture while it's halfway, and the top shows the old one and the bottom the new one. That's tearing. So change it just after a refresh finishes, when you have the longest time before the next.

*Animation, slide S3-5 · Between two pictures*
- A woven horse walks across a cloth screen while a reading bar moves down. The picture changes with the bar at the middle, and `tear` splits it there: new legs under an old back.
- The swap moves to just after the bar reaches the bottom. The horse walks on whole.

**S3.6: One copy of each letter**
- *On screen:* *flyweight: many uses, one shared copy* · *factory: ask for it, don't build it*.

> A page of text might have two hundred letter e's. You don't need two hundred pictures of an e. Keep one, and point to it. Programmers call that a flyweight. And when the code wants something to draw, it asks for it by name, without knowing where it came from. That's a factory. Drivers work this way too: you ask to open a device, and you don't care which kind of chip answers. Put the two together, and your screen code stays small.

*Animation, slide S3-6 · The pattern-card rack*
- A **rack of punched cards**, one per letter, with a window in front. Requests drop in as slips: *e*, *e*, *t*, *e*.
- For each, the same *e* card slides to the window, is stamped onto the cloth, and goes back on its peg. Twelve e's on the cloth, one card on the rack, and twelve thin threads all running to it.

---

## S4. Memory you can't write over (~4.2 min) *[pp. 242–248]*

**S4.1: Erase the lot, then write**
- *On screen:* *EEPROM: small, byte by byte* · *flash: large, erased a sector at a time*.

> All those pictures have to live somewhere that survives a power cut. A small EEPROM lets you change one byte at a time. Flash is far bigger and far cheaper, with an awkward fact of its own: you can't write over what's there. First you have to erase, and you can only erase a whole sector, often several kilobytes. By the way, the word volatile in C has nothing to do with this. There it means: this variable can change behind your back.

*Animation, slide S4-1 · The dye vat*
- A small pot dyes one skein: easy to change. Beside it, a huge **dye vat** holds four thousand skeins on one frame.
- One skein needs a new colour. The entire frame has to be lifted, bleached white together, and dyed again, and the one skein looks rather small in the middle of it.

**S4.2: Pack the pictures**
- *On screen:* *name → identifier → place in flash*; *list + one packed file*.

> Flash is a good home for pictures. Let a script do the packing. It takes every image, gives it an identifier, notes where it starts and how wide and tall it is, and joins them all into one file. Your code gets the list of identifiers, and flash gets the file. You'll think that script is temporary. It won't be, so take a few extra minutes and make it a good one.

*Animation, slide S4-2 · The sample book*
- Loose swatches of cloth of all sizes go into a **press**, which packs them edge to edge in one long strip.
- As each goes in, a tag flies to an index card: *icon_heart · starts at 4,512 · 30 × 40* (*for example*). A finger on the card, and the strip unrolls to the right place.

**S4.3: Pause: how big is a font?**
- *On screen:* *94 characters · 30 × 40 dots · 16 bits a dot*; the ring.

> How much room will you need? Work it out for one font. Ninety-four characters, which covers English. Each is thirty dots by forty, with sixteen bits of colour. Roughly how many kilobytes is that? <gap 4>

*Animation, slide S4-3 · An empty shelf*
- One letter *g*, thirty dots by forty, is hung on a hook. Behind it are ninety-three empty hooks going off into the dark. Then it's still.

**S4.4: Answer: 220 kilobytes**
- *On screen:* 94 × 30 × 40 × 16 bits ÷ 8 = 225,600 B ≈ **220 KB**; *with 25% spare: 275 KB*; *8 × 6, grey: 4.5 KB*.

> About two hundred and twenty. One font, in one size, may well be bigger than your whole program. A tiny eight by six one is only four and a half. So add up all your fonts and pictures, leave at least a quarter spare, because it will grow. Then ask how long it takes to send a full screen: the number of dots, times the bits in each, divided by the bits a second.

*Animation, slide S4-4 · The scales*
- The ninety-three hooks fill in a wave. The whole rack is set on a **weighing beam**, with a small packet labelled *the program* (*for example, 120 KB*) on the other side. The beam tips hard.
- The tiny font is set beside the packet, and the beam doesn't notice.

**S4.5: A list, not a place**
- *On screen:* *serial number · last boot · cause · boot count*; *key → newest value*; *two sectors, taking turns*.

> You'll also want to save small things: a serial number, the reason for the last restart, how many times it's been switched on. Give each a fixed address, and changing one means erasing them all, serial number included. Use a key-value store. New values go at the end of a list, and the old one's crossed out. To read, look for the latest. When the sector's full, copy the live values to a second sector, and erase the first. Don't write your own. Chip makers supply them, sometimes under the name emulated EEPROM.

*Animation, slide S4-5 · The dye-house notebook*
- A **notebook** with entries written down the page: *boots 41*, crossed out; *boots 42*, crossed out; *boots 43*. *Serial number* stands at the top, untouched.
- The page fills. Only the uncrossed lines lift off and settle on a fresh page, and the old one is wiped blank, ready for its turn.

**S4.6: It wears out**
- *On screen:* *about 10,000 erase-and-writes* · *once a second, in one place: 2 h 47 min* · `0x55` → `0x57`.

> The last awkward fact: flash wears out. Some parts last for about ten thousand erases and rewrites. Update the same place once a second and it's worn out in under three hours. It doesn't catch fire. The bits get sticky. You write a U and you read back a W. So spread the writing over all the sectors. That's called wear levelling. Look for bad ones, and stop using them. A good flash file system does this for you, and survives a power cut as well.

*Animation, slide S4-6 · Threadbare*
- A cloth with one spot being rubbed by a brush, once a second, with the clock running fast to 2:47. `fractalNoise` thins the spot until threads show and one bit sticks: `0101 0101` becomes `0101 0111`, U becomes W.
- The same brushing, moved a little each time over the whole cloth. The clock goes on running and the cloth only fades evenly.

**S4.7: Waiting for the eraser**
- *On screen:* *20,000 samples a second × 25 ms = **500 samples** to hold*; *metadata: +10%*.

> If you're recording measurements, there's another catch. Erasing is slow. Say a sector takes twenty-five milliseconds, and you take twenty thousand samples a second. That's five hundred samples arriving with nowhere to go. You need memory to hold them. And allow for metadata, the data about your data, such as when it was taken. Start with ten percent extra. And think about that time. A thirty-two-bit count of milliseconds runs out after forty-nine days. Use a real clock chip, in universal time, so nothing jumps when the clocks change.

*Animation, slide S4-7 · Bobbins on the floor*
- The vat is bleaching, with a 25 ms bar over it. **Bobbins** keep coming off the spinner and have to be caught in a basket; a counter runs to 500 as the bar ends, and the basket is full to the brim.
- Little tags, one bobbin in ten, carry a time. A tag reads *4,294,967,295 ms*, ticks once, and goes back to zero.

**S4.8: The power will fail**
- *On screen:* *write "erasing 12" → erase → write "done 12"* · *at start-up: any "erasing" with no "done"?* · *checksum each block*.

> And the power will go out at the worst moment. Say it goes in the middle of an erase. Keep a short list in another part of flash. Before you erase, note which block. Afterwards, note that it's done. At start-up, look for a start with no finish. For ordinary writes, that's too much trouble, so add a checksum to each block, and throw away any that don't add up. Small blocks lose less when the power goes. Big ones cost less time. Choose on purpose.

*Animation, slide S4-8 · Lights out mid-bleach*
- A door tag is hung on a vat: *emptying 12*. Halfway through the bleaching, every lamp in the mill goes out.
- A single match is struck. By its light, the list on the wall is read: *emptying 11, done 11, emptying 12*, and then a gap. The vat is emptied again, and *done 12* is chalked in.

---

## S5. What a sensor really says (~2.0 min) *[pp. 248–252, Figure 8-7]*

**S5.1: Smooth, then stepped, then smooth**
- *On screen:* *ADC: 1 3 3 2 3* → *÷ 2 → 0 1 1 1 1* → *DAC*.

> Now the measurements. The world is smooth, and a processor only has numbers. An analog to digital converter takes a reading at regular moments and rounds each to a whole number. A second converter turns numbers back into something smooth. Take five samples of a sound and halve them to make it quieter. One, three, three, two, three becomes zero, one, one, one, one. It's quieter, and it's also a different sound. With so few levels, rounding does damage.

*Animation, slide S5-1 · From thread to steps*
- A smooth curve of gold thread enters on the left. `linearProgressivePixelate` takes over from left to right, until it's standing in five blocks: 1 3 3 2 3.
- Each block is pressed to half its height and rounded down, and the shape is lost: one empty place and four equal blocks. The smooth line drawn through them at the right is nearly flat.

**S5.2: More levels, more signal**
- *On screen:* *8 bits: 256 levels* · *16 bits: 65,536 levels* · *signal-to-noise ratio*.

> Two numbers describe a converter: how often it samples, and how many bits it gives. Eight bits has two hundred and fifty-six levels. Sixteen has sixty-five thousand. Between them they decide how much memory and speed you'll need. And they don't help if you're measuring noise. The signal is what you want. Noise is everything else. What matters is how big one is next to the other, the signal-to-noise ratio.

*Animation, slide S5-2 · The whisper in the mill*
- A thin teal melody line can't be seen among the clatter of gold loom noise. The looms are stopped one at a time, and the same line, no louder, is now plain.
- Beside it, a staircase with few steps is cut finer and finer until it looks like a ramp: 256, then 65,536.

**S5.3: Every sensor is a thermometer**
- *On screen:* *the reading moved; the thing didn't*.

> One more thing about sensors. Nearly all of them also measure temperature, whether you want it or not. Warm the room, and the pressure sensor drifts, the scale drifts, the microphone drifts. So expect to calibrate for temperature, and be pleased if it turns out you don't need to.

*Animation, slide S5-3 · The afternoon sun*
- A stone weight sits on a scale. Nothing is touched. Sun moves across the mill floor, and `whiteBalance` warms the picture from blue to amber as the needle creeps up with it.
- A second, small thermometer is hung beside it. Its movement is subtracted, and the needle goes back to the mark.

**S5.4: Let the sensor do it**
- *On screen:* *digital sensors: converted, filtered, harder to disturb* · *noise goes out as well as in*.

> Digital sensors cost a little more and do the converting for you, often with filters and temperature correction built in. And numbers on a wire are much harder to disturb than a delicate voltage. But noise travels both ways. Your own clocks and wires are small radio transmitters. Many countries won't let you sell a product until it's been tested in a shielded room, with all its wires busy at once. Writing the firmware that keeps them busy may be your job.

*Animation, slide S5-4 · The padded room*
- An electronic box sits alone in a room lined with **foam wedges**, under a single aerial that tilts down to listen.
- Every wire on the box lights at once, and faint rings leave it. The aerial's line stays under a dashed limit, apart from one spike that crosses it. A ground lid is fitted, and the spike sinks.

---

## S6. Follow the data (~3.3 min) *[pp. 252–258, Figures 8-8 and 8-9]*

**S6.1: Waiting for something, or drowning in it**
- *On screen:* *event-driven: something happened* · *data-driven: there's always more*.

> Some systems wait for things to happen: a button, an alarm. Others never wait. There's always more data. A flight recorder. A music player. A heart monitor. Get some, process it, store it, repeat. Most products are a bit of both, and it helps to know which part is which. For the data half, only one thing matters: you have to get through it slightly faster than it arrives.

*Animation, slide S6-1 · The shop bell and the river*
- Left: a counter with a **bell**, nobody there, a long silence, then one ring. Right: a **mill race**, with the wheel turning and water that never stops.
- The water rises a little with every turn. The wheel speeds up slightly, and the level begins to fall. The bell rings once more.

**S6.2: What if you fall behind?**
- *On screen:* *skip some · do less · stop and say so*.

> Sooner or later you'll fall behind. There's a restart, or an error, and the pile grows. Decide now what happens then. Skip some data and catch up? Do a simpler version for a while? What does a missing second cost? For music it's a click. For a flight recorder it may be the second that mattered.

*Animation, slide S6-2 · A dropped stitch*
- Cloth comes off the loom and a jam piles thread at the back. Three ways out, shown one after another on the same cloth: **a gap** in the weave, **a coarser weave** for a hand's breadth, and **a red stop flag** woven in.

**S6.3: Swap a step, or swap the recipe**
- *On screen:* *strategy: has a step you can change* · *template: is a list of steps, some replaced*.

> Say the steps are sample, process, output. Today, process means make it quieter. Tomorrow, louder. Don't fill the loop with ifs. Let the loop hold a pointer to whichever function it should use, and change the pointer. That's the strategy pattern. Its cousin is the template. The order of the steps stays fixed, and a version can replace any of them. For testing, replace sample with one that reads from a file, and the rest never knows.

*Animation, slide S6-3 · Change the cam, or change the loom's front end*
- A loom with one slot for a **drum**. The *quieter* drum is lifted out and *louder* is slotted in, and the cloth's pattern changes mid-run without the loom stopping.
- Then the whole loom is seen as three bolted sections. The first is unbolted and a reel marked *test data* takes its place. The two sections behind it keep their own rhythm.

**S6.4: A pipeline**
- *On screen:* *4 channels → take out noise → low-pass filter → keep 2 channels → store / thin out and draw*.

> When there are several steps, each one's output is the next one's input. That's a pipeline. Take a heart monitor. Four channels come in. One stage takes out noise, the next smooths what's left, the next picks the two clearest channels. Then it splits. Everything goes to storage, while a thinned-out copy goes to the screen as a moving graph. The nice thing is that you can test each stage alone, and change one without touching the rest.

*Animation, slide S6-4 · Carding, spinning, dyeing*
- The **whole mill in cross-section**, left to right. Four fuzzy gold strands come in. A carding comb pulls out the burrs, a spinner smooths them, a gate lets two through, and they turn teal.
- After the gate they fork: one fills spools on a shelf, and every tenth stitch of the other goes onto a moving cloth that shows a heartbeat trace (*drawn, not recorded*).

**S6.5: Nothing is instant**
- *On screen:* *filter of 3 → wait for 2 more* · *filter of 16 → wait for 15 more*.

> Each stage also adds a delay. A filter that averages three samples can't answer about the first until two more have arrived. Then a filter over sixteen has to wait for fifteen more on top. That's latency, and it adds up along the line. Other stages work on a window of time. If a heart won't beat faster than two hundred and fifty times a minute, beats are at least two hundred and forty milliseconds apart, and that tells you how long to make the window. Overlap the windows, in case a beat lands on the edge of one.

*Animation, slide S6-5 · A row of waiting rooms*
- A numbered sample 0 walks into a **waiting room with 3 chairs**. The door opens only once all are taken. It comes to the next, with 16 chairs, and sits down again.
- Above, a 240 ms frame slides along the heartbeat trace. One beat falls across its edge, and the next frame, overlapping, catches it whole.

**S6.6: Pause: how late is sample zero?**
- *On screen:* *filter of 3, then filter of 16; one new sample each tick; sample 0 arrives at tick 0*; the ring.

> So here it is as a question. A new sample arrives on every tick, and sample zero arrives at tick zero. It goes through a filter of three, then a filter of sixteen. At which tick does the first result come out? <gap 4>

*Animation, slide S6-6 · The floor clock*
- The waiting rooms are seen from above as 3 squares and 16, all empty, with a clock over the exit reading *tick ?*. Then it's still.

**S6.7: Answer: seventeen**
- *On screen:* 2 + 15 = **17 ticks**; *at 44,100 samples a second: 0.385 ms*.

> Seventeen. Two for the first filter, fifteen more for the second. At forty-four thousand, one hundred samples a second, that's less than half a millisecond, and nobody will notice on a heart monitor. But if the output steers something, every stage you add makes it react later.

*Animation, slide S6-7 · Dominoes with a delay*
- The squares fill one tick at a time, 3 and then 16 with the first result going into the second room at tick 2. The exit clock counts to 17 and the door opens.
- A small toy cart follows a line using the delayed reading, and swerves later each time another room is added to the corridor.

---

## S7. Do the sums (~2.4 min) *[pp. 258–261, Figure 8-10]*

**S7.1: Pause: how much is coming in?**
- *On screen:* *44,100 samples a second · 4 channels · 16 bits each*; the ring.

> Now put numbers on it. The heart monitor samples forty-four thousand, one hundred times a second, on four channels, at sixteen bits each. How many bytes a second is that? <gap 4>

*Animation, slide S7-1 · The blank slip*
- A ledger slip (R3) hangs from the first machine of the mill plan. Three numbers are stamped on it with × between them, and the last line, *B per second*, is blank. Then it's still.

**S7.2: Answer, and a burst**
- *On screen:* 44,100 × 4 × 16 = 2,822,400 b ÷ 8 = **352,800 B a second**; *clock ≥ 2.8 MHz*; *4 s = 1.35 MB, against 512 KB of RAM*.

> Three hundred and fifty-two thousand, eight hundred. Multiply for bits, then divide by eight. So the clock on that bus has to run at two point eight megahertz, at the very least. Now say you want to keep the last four seconds of something interesting. That's one point three five megabytes. Your processor has half a megabyte. You've just learnt that it needs more memory, or a shorter recording, and nobody has bought anything yet.

*Animation, slide S7-2 · Four seconds in a half-size trunk*
- The slip fills in. Four rolls of cloth, one per second, arrive to be packed in a **travelling trunk** marked 512 KB. One goes in whole, the second only halfway, and the lid won't close over it. The other two wait on the floor.
- 1 roll = 352,800 B, so the trunk takes 1.49 of them.

**S7.3: The whole chain**
- *On screen:* *in: 352,800 B/s, 2.8%* · *store 2 channels + 10%: 194,040 B/s, 1.6%* · *screen 240 × 240 × 30 a second: 1,728,000 B/s, 13.8%* · *on one shared 100 MHz bus: 18.2%*.

> Do the same for every link. Say one fast bus carries it all, a hundred million bits a second. The sensor takes under three percent. Storage keeps two channels, plus ten percent for metadata: under two. The screen, a small one at a byte a dot, thirty times a second, takes nearly fourteen. Add them up, and it's about eighteen percent. Plenty of room. And look who's using it. Not the sensor. The screen.

*Animation, slide S7-3 · Walking the mill with a clipboard*
- The camera walks through the cross-section, and a ledger slip is hung on each link as its numbers are said.
- All the slips fly to one wide **ribbon** representing the bus, and cover it to scale: 2.8, 1.6 and 13.8 percent. The rest stays bare.

**S7.4: A bus with room, and a part with none**
- *On screen:* *flash: erase 500 ms + write 330 ms = 830 ms of every second* (*for example*).

> But the bus isn't the only limit. Look at the flash in this design. For each second of data, it spends half a second erasing and a third of a second writing. It's busy for eight hundred and thirty milliseconds out of every thousand. The wires are nearly idle, and the flash hardly rests. One slow erase more than you'd planned, and it's late. Check the normal case, then check the worst one.

*Animation, slide S7-4 · The narrow loom*
- Two round **dials** like pressure gauges hang side by side. *Bus* points at 18, deep in the green. *Flash* trembles at 83.
- A clock face with a second hand sweeps: half the circle fills with *erase*, a third with *write*, and only a thin slice is left clean. One extra erase drops on it and spills past the top of the dial.

**S7.5: Everyone wants the same shelf**
- *On screen:* *How big? (Mb or MB?) · How fast to read, write, erase? · How much at a time? · How many times?*

> Memory is usually shared. The screen wants its pictures, the recorder wants to write, the key-value store picks that moment to erase, and everybody waits. An urgent job can end up stuck behind one that isn't urgent at all. So, for each memory, ask four things. How big is it? Careful: chips are sold in megabits, and that's eight times smaller than it sounds. How long to read, write and erase? How much must be erased at once? And how many times can it be?

*Animation, slide S7-5 · One ladder in the stockroom*
- A stockroom with tall shelves and only **one ladder**. Three bobbins arrive with slips: *picture*, *record*, *tidy up*. The tidier is up there first, slowly dusting, while the one with the red *urgent* slip stands at the bottom.
- A crate marked *64 Mb* is opened. Inside, with a great deal of packing straw, is a box marked *8 MB*.

---

## S8. Close (~1.0 min) *[pp. 262–264]*

**S8.1: Ask before you build**
- *On screen:* *One device, or many? · Steady, or in bursts? · What if it can't connect? · How precise? · Where will it live? · What powers it? · What if it fails? · Who's it for?*

> So when someone asks you to design a sensor system, don't start with a chip. Start with questions. Is it one device or a hundred? Does data flow steadily, or in bursts, and what if it can't connect for a week? How precise does it have to be? Where will it live, and what powers it? What happens if it fails? What can it cost, and who's going to use it? Every answer puts a number on one of those links.

*Animation, slide S8-1 · The order book*
- A heavy **order book** opens on a blank first page. Questions are written in the margin one at a time, and for each a faint line of the mill plan is drawn on the page opposite: a machine, a shelf, a window, a battery.
- By the last question, an entire small mill has been designed, and nothing has been built.

**S8.2: Will it keep up?**
- *On screen:* *Share the wires. · Count the dots. · Spread the writes. · Mind the noise. · Follow the data, and put a number on every link.*

> Keys share wires. Pictures are bigger than you think. Flash has to be erased, and wears out. Sensors bring noise. Each of those you can handle alone. Whether it all works together is a question about flow. Follow the data from one end to the other, put a number on every link, and check the worst case. Then you won't have to wonder whether it'll keep up. You'll know.

*Animation, slide S8-2 · The thread holds*
- The mill of S0.1 again, with a slip on each machine. The main lever goes down. This time the thread runs the whole length, evenly taut, and the cloth that comes off the end has the title woven into it.
- The snapped thread from the opening is still lying on the floor as a question mark. The shuttle picks it up, and it's drawn into the weave.

---

## Appendix A: Corrections and checks

1. **How long flash lasts (correction).** The source says 10,000 writes at one a second is 16.7 minutes. 10,000 ÷ 60 is 166.7 minutes: 2 h 46 min 40 s. S4.6 uses the right figure, rounded to 2 h 47 min.
2. **The display's bandwidth (correction).** The source's drawing prints 172,800 bytes a second. 240 × 240 × 30 = 1,728,000. Its own 14% belongs to the larger number; the printed one would be 1.4%.
3. **Bits and bytes.** The source's bandwidth line multiplies to bits and prints bytes. S7.2 shows both steps.
4. **Time to update a screen (correction).** The source multiplies dots by time per bit, leaving out bits per dot. At 10 Mb a second, a 240 × 320 screen at 24 bits takes 184 ms, not 7.7. S4.4 includes the bits.
5. **Filter delay (correction).** With sample 0 at tick 0, a 3-point filter answers at tick 2, and a 16-point one fed from it answers at tick 17. The source's drawing has it leaving at 18.
6. **Digital signal processing** is described in the source as changing data from analog to digital. That's the converter's job. The video doesn't use the term.
7. **Real-time clocks** run slow when it's cold, the source says. An ordinary crystal runs slow when it's hot as well. Not in the narration.
8. **The row scan.** The source drives idle rows high. Two keys pressed in one column would then join a high output to a low one. S1.2 says "let it go" (idle rows float). The source also says a matrix can't raise an interrupt; with every row held low, any key can. The video says "normally done with polling".
9. **The hex code for 3** depends on which bar is the top bit: `0x79` or `0x4F`. Both are shown.
10. **`Template` in the source** lacks its closing semicolon. No class code is shown.
11. **Erase times:** "tens of milliseconds" (25 ms for one sector) and 500 ms in each second (the total for the example design) are different things. S4.7 and S7.4 label them differently.
12. **The bus share.** The source gives each link's share separately. The sum, 18.2%, assumes that all three share one 100 MHz bus, which S7.3 says out loud. The *thinned-out* stream (17,640 B a second) never leaves the processor, so it isn't counted.
13. **The program of 120 KB** (S4.4) is invented for scale, and tagged *for example*. So are the identifiers in S4.2 and the boot counts in S4.5.
14. **1.35 MB** is in units of 1,048,576 bytes; the source gives 1.3.
15. **Left out:** named application notes, named file systems, 14- and 16-segment displays, the frequency domain, the list of legal limits, satellite positioning as a clock source, and the reading list.

## Appendix B: Spoken forms (ElevenLabs)

| Written | Narration spelling |
|---|---|
| EEPROM | "double-E prom" |
| `0x79`, `0x4F` | "hex seventy-nine", "four F" |
| ADC, DAC | "analog to digital converter", "a second converter" |
| 240 × 320 | "two hundred and forty by three hundred and twenty" |
| Charlieplexing | "Charlie-plexing" |
| KV store | "key-value store" |
| N² − N | "N squared minus N" |
| 44.1 kHz | "forty-four thousand, one hundred times a second" |
| Mb, MB | "megabits", "megabytes" |
| U, W (0x55, 0x57) | "a U", "a W" |
| S7.3's small percentages | "under three percent", "nearly fourteen" |

## Appendix C: Build plan

- Current Remotion layout, script as data with `{cue}` marks and `<gap 4>` at the four pauses.
- Build the mill cross-section first, as one wide scene that S6.4, S7.3 and S8.2 move through. S0.1 uses the same machines with the links undone.
- Take every quantity on a slip from one data file computed by the same formulas as `check/check.py`.
- Scale drawings (S3.2, S4.4, S7.2, S7.3) are computed, never drawn by eye.
- Look at every `@end` frame with real timing before the full render.

## Appendix D: Decisions

- **Title.** *Will It Keep Up?* is a working title. Alternatives: *Follow the Data*; *A Number on Every Link*.
- **One video or two.** It splits cleanly after S4 into *Share the Wires, Count the Dots* (buttons, screens, flash) and *Will It Keep Up?* (sensors, pipelines, sums). They would run about 10½ and 9 minutes. Recommended: keep it as one.
- **The heart monitor.** It's the source's own example and ties S6 and S7 together (recommended). If a medical example is unwanted, the same numbers work for a four-microphone recorder, though S6.5's window would need a new reason.
- **Cuts if time is short,** in order: S5.4's testing half (~20 s); S3.3 (~30 s); S6.2 (~25 s); S4.2 (~30 s).

## Appendix E: Coverage of the source

| Source | Beats |
|---|---|
| p. 234 parts into a system | S0.1 |
| pp. 234–235 key matrices, Charlieplexing (Fig. 8-1) | S1.1–S1.4 |
| pp. 235–237 segmented displays (Fig. 8-2) | S2.1, S2.2 |
| pp. 237–240 pixels, assets, greys, RLE (Figs. 8-3, 8-4) | S3.1–S3.3 |
| pp. 240–242 refresh, placing glyphs (Fig. 8-5) | S3.4, S3.5 |
| pp. 242–244 flyweight and factory (Fig. 8-6) | S3.6 |
| p. 244 external flash | S4.1 |
| pp. 244–246 display assets in flash | S4.2–S4.4 |
| pp. 246–247 key-value stores | S4.5 |
| p. 247 little file systems | S4.6 |
| pp. 247–248 data storage, timestamps | S4.7 |
| pp. 248–249 power failure | S4.8 |
| pp. 249–251 analog signals (Fig. 8-7) | S5.1–S5.3 |
| pp. 251–252 digital sensors, interference | S5.4 |
| pp. 252–253 data handling | S6.1, S6.2 |
| pp. 253–254 strategy and template | S6.3 |
| pp. 255–259 pipelines (Figs. 8-8, 8-9) | S6.4–S6.7 |
| pp. 259–261 speeds and feeds (Fig. 8-10) | S7.1–S7.4 |
| p. 262 memory throughput | S7.5 |
| pp. 262–263 further reading | left out |
| p. 264 designing a system | S8.1 |
