# Weigh It First *(working title)*
### Reading the map file, cutting code and RAM, profiling, and speeding up one loop: how to make a small device do more with less, and what each saving costs

*An outline for one video on Chapter 11, "Doing More with Less", of Elecia White,* Making Embedded Systems, *2nd ed. (O'Reilly, 2024): `material/Making-Embedded-Systems-2e.pdf`, PDF pp. 306–341. The printed page number is one less. Tables 11-1 and 11-2 and Figures 11-1 to 11-5 were read from the rendered pages. Bracketed page tags are PDF pages, for the builder only. `check/check.py` checks every number, table, bit pattern and worked example (101 checks pass).*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

**Video (2026-12-18).** Rendered: 39 scenes, 18:47, voiced by Clyde on eleven_v4. The MP4 is `out/weigh-it-first.mp4`, with `chapters.txt` and captions (`weigh-it-first.srt`) beside it. The player page is `deck/index.html` and the storyboard is `storyboard/index.html` (its stills were deleted after the render).

- **It is standalone.** It assumes no other video and never mentions one. Registers, the stack and the map file are explained where they first appear.
- **It never points at its source.** Not "the book", "chapter", "section", "page", "figure", "the author", "series" or "interview". The linker's own word for its blocks is avoided too: on screen they are just `.text`, `.data`, `.bss`. No forward references.
- **No people**, no named chips, vendors, toolchains, libraries, websites or other books. The anecdotes in the source with named people are left out.
- **Nothing is compiled or run.** The C on screen is the source's, corrected by reading (Appendix A). Behaviour and every number are checked by small Python models in `check/check.py`.
- **Invented numbers are labelled.** The overlay buffer sizes, the stack measurement, the I/O-line timings, the sample counts and the diminishing-returns hours are tagged *for example* on screen.
- **Short gaps between scenes,** about 0.6 s. **Four pause beats** (S1.7, S2.2, S4.7, S5.1), each with the 4-second countdown ring. Nothing else moves during a countdown.
- **One animation per slide,** written under its beat. No device is used twice, apart from the recurring elements below.
- **The world is packing for a long trek with one rucksack.** The device is the walker, drawn only as **a rucksack and a pair of boots**, never as a person. Its three kinds of memory are three parts of the pack: the **main compartment** is flash (packed once, at home), the **lid pocket** is RAM (things taken out and put back on the move), and the four **hip-belt pockets** are registers (reached without stopping). The map file is the **packing list**, with a weight against every item; the profiler is the **route card**, with a time against every leg. Code, numbers and map-file lines stay plain. Everything from the trek is tagged *illustration*.

**Recurring elements** (not counted as devices)

| | Element | Meaning |
|---|---|---|
| R1 | **The rucksack and boots** | The device. Main compartment = flash, lid pocket = RAM, hip-belt pockets = registers |
| R2 | **The packing list** | The map file: a strip of paper, bottom right, where the line being discussed is ticked |
| R3 | **The kitchen scale** | A small digital scale whose readout shows bytes; anything weighed goes on it |
| R4 | **The countdown ring** | Pause beats only |

**Heavy effects, each used once for one meaning**

| Effect | Slide | Meaning |
|---|---|---|
| `skew` | S1-4 | Data knocked out of line with the word boundaries, until fill squares it |
| `shrinkwrap` | S1-5 | The same code packed tighter by the compiler, contents unchanged |
| `checkerboard` | S2-3 | Free memory broken into pieces: fragmentation |
| `contourLines` | S3-1 | The terrain of effort: where the time will go |
| `pixelate` | S3-4 | A picture built from samples: coarse at first, sharper with every sample |
| `tile` | S4-9 | The same line of code repeated until it fills everything |

None is used by the chapter 6, 7 or 8 outlines.

**Libraries beyond the plain kit** (from `JS_ANIMATION_CAPABILITIES.md`): three.js T09 dissolve, run so the pack's shell burns away, with one orbit (S1-1); Matter.js baked drop (S0-1); D3 to-scale stack (S1-3), crossing lines (S1-8) and a radial timeline of one loop round (S3-4, untried in the gallery); a D05-style stream of flash bands for the scorecard (S1-5); Rough.js hand-drawn elevation profile (S6-1).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About 20½ min: 7 parts, 39 beats, four 4 s pauses |
| **Audience** | Someone who has built firmware that worked, and has now run out of code space, RAM or time on a small device |
| **Thesis** | Code space, RAM and processor time are scarce, and most tricks trade one for another, spending your time and some of the design's robustness. So weigh before you cut: the map file shows where the bytes go, a profiler shows where the time goes. Then trade the biggest items first, on purpose, keeping score |
| **One-line answer** | Measure first, trade on purpose, and leave room from the start |

**Terms, each explained once where it first appears**
- **Linker**, **map file**, **flash**, **RAM**, **read-only data**, **fill**.
- **Optimise for size**, **library**, **macro**, **function call**, **fixed point**.
- **Dynamic allocation**, **heap**, **fragmentation**, **stack**, **canary pattern**, **register**, **parameter**, **scope**, **stack frame**, **tail call**, **global**, **overlay**.
- **Profiler**, **oscilloscope**, **return address**, **wait state**, **pipeline**, **sign extension**, **pointer**, **loop unrolling**, **lookup table**, **assembly**.

**Palette.** Map paper `#efe6d2` and boot brown `#6b4a2f` on night camp `#1c2321`; code space (flash) moss `#7d8a3c`; RAM sky `#4a9bb0`; time (cycles) trail orange `#d98a3a`; trouble `#d9485f`; stone `#7b7f86`. Each resource keeps its colour throughout.

**On screen.** Sizes in bytes (**B**), with decimal beside every hex number the first time it appears. One sum at a time. Code in a mono font at 26 px or more, with the line under discussion lit.

---

## S0. Cold open (~1.0 min) *[pp. 306–307]*

**S0.1: Out of room**
- *On screen:* title, *Weigh It First*; three gauges, *code space · RAM · processor time*, each near the red; then a fourth, smaller: *+ your time*.

> The product is nearly done. Then the build fails: out of code space. Or the device crashes now and then, and nobody knows why, because it's out of memory. Or it simply can't keep up. Three things run short on a small device: room for code, working memory, and processor time. A fourth runs short too: yours. Here's how to get more from all four, and what each trick costs.

*Animation, slide S0-1 · The lid gives way*
- A rucksack stands by a door with its boots beside it, every pocket bulging. Three straps, labelled *code space*, *RAM* and *time*, creak tight one after another.
- The lid buckle pops. Three items tumble out onto the floor and settle (a baked **Matter.js** drop: a mug, a torch, a coil of rope). A small watch on the boots, *your time*, ticks once.

**S0.2: Every saving has a price**
- *On screen:* *trade one resource for another* · *shared parts are tied parts* · *a bigger chip costs every unit*.

> First, know the price. Most tricks trade one resource for another: more code for less memory, more memory for more speed. Some make the design fragile. Two parts that share memory are now tied together, and the next person won't see the knot. Sometimes the cheapest fix is a bigger chip, if you're only making a few. So find out what you have plenty of, and where the scarce things go. Weigh it first.

*Animation, slide S0-2 · The hidden knot*
- The items from the floor are sorted into two piles: *plenty* (moss) and *short* (red).
- Two pouches from different piles are tied with a cord. The rucksack's flap folds down over the cord, and all that shows is two pouches that look independent. The flap lifts once, the knot shows, and it closes again.

---

## S1. Code space: read the packing list (~4.4 min) *[pp. 307–317, Tables 11-1 and 11-2]*

**S1.1: The packing list you already have**
- *On screen:* *build → linker → `.map` file* · *everything in the image: where it is, how big* · *not sure? change one thing, rebuild, compare*.

> When the code is too big, don't guess what to cut. The linker, the tool that joins your code into one image, can write a map file. It lists everything in the image: where it is, and how big. You may have to switch it on. Every toolchain lays it out differently. If you're unsure what a line means, change one thing, rebuild, and compare the two maps.

*Animation, slide S1-1 · Through the cloth*
- A 3D rucksack (**three.js**, low-poly canvas texture). The camera makes one slow half-orbit while the canvas shell **dissolves** along a noise pattern with a thin gold edge (the gallery's T09 shader), leaving the packed gear standing in place, layer by layer, as if seen through the cloth.
- Inside, every item has a paper tag. The tags lift out one by one and settle in a column on the right, which becomes the packing list (R2).

**S1.2: How full is it?**
- *On screen:* map lines `Flash  0x00000000  0x00008000  xr` / `RAM  0x10000000  0x00002000  xrw` / `.text  0x00000000  0x7ccd`; then *flash 32,768 B · code 31,949 B · starting values 324 B · left: **495 B** (98.5% full)*.

> Near the top is the memory layout. On this small chip, flash is hex eight thousand bytes: thirty-two kilobytes. RAM, the working memory, is eight. Further down, the line marked dot text holds all the code: hex seven C C D, nearly thirty-two thousand bytes. Add the starting values for variables, which live in flash too, and four hundred and ninety-five bytes are left. Nothing marks that line as the important one. You have to know to look.

*Animation, slide S1-2 · The dry bag*
- A clear **dry bag** with a printed scale from 0 to 32 KB stands upright. Moss-coloured gear pours in to the 31,949 mark, then a thin pale band for the 324 bytes of starting values.
- The empty part at the top is a sliver. A tag clipped to it turns over: `0x7ccd` on one side, *31,949* on the other; the sliver is labelled *495 B*.

**S1.3: Weigh every item**
- *On screen:* map lines `.text.Initialize  0x0000037c  0x7c  main.o` · `.text.main  0x000003f8  0xb4  main.o` · `.text.__bhs_ldivmod  0x00006ec0  0x20c  rtlib.o`; beside them *124 B · 180 B · 524 B*; below, *`memcpy.o` included because of `aes256.o`*.

> Next comes every function, with its address, its size, and the file it came from. Look for the big ones first. Often they're library code you never wrote, and even an operator can call a function. Here, one routine for signed division takes five hundred and twenty-four bytes: nearly three times the size of main. The map also says why each library piece is there. This one came in because the encryption file calls mem-copy.

*Animation, slide S1-3 · The tower to scale*
- Each function from the list is placed on the kitchen scale (R3) and then stacked into a tower whose block heights are **computed with a D3 stack**, to scale. *Initialize* and *main* are slim blocks.
- The division routine is set on the scale: the readout jumps to 524, and its block lands in the tower nearly three *main*-heights tall. A thin thread runs from the `memcpy` block back to the `aes256` line on the list.

**S1.4: Not only code**
- *On screen:* `.rodata.str1.1  0x36  main.o` → *54 B of fixed strings* · *`#define` or `const`: both take room* · *fill: bytes lost between files*.

> Functions aren't the only thing taking room. Every fixed string, every error message, is stored as read-only data. A constant takes room whether it's written with define or with const. Between files you'll also see fill. If one file's constants end partway through a four-byte word, the next starts on a fresh word, and the bytes between are wasted. Go after the big things first.

*Animation, slide S1-4 · Off the line*
- A strap of gear loops, four bytes to a loop, with a fine grid line at every loop. Constants clip on neatly until a five-byte one arrives and straddles a line.
- `skew` shears everything after it out of line with the grid. Three grey **filler** bytes slide into the gap and the strap snaps square again; the fillers stay, dimmed.

**S1.5: Squeeze, then keep score**
- *On screen:* *the compiler's size option (for example `-Os`)* · scorecard: *Baseline 31,949 + 324 = 32,273 (`7E11`)* · *Test code taken out: 5,320 freed (put back)* · *Own `abs()`: 2,104 freed* · *Table built at start-up: 40 more, 2,144 in all*.

> Start with the tools. Most compilers can optimise for size instead of speed, and that may be enough. If that's not enough, keep score: the baseline, then a row for every change and the bytes it freed. Taking out the test code freed over five thousand, but the tests earn their place, so they went back. A home-made version of one library function freed two thousand.

*Animation, slide S1-5 · Vacuum-packed*
- A sleeping bag labelled *the same code* goes into a clear bag. `shrinkwrap` pulls the plastic tight around it, wrinkles and all, and the bundle shrinks. Nothing inside changes.
- Beside it, the scorecard as a stream (a **D3 `stack`, D05-style stream**): the 32 KB of flash as bands, *code*, *starting values* and *free*, flowing left to right through the changes. The free band swells at *test code out*, narrows again at *put back*, then widens at each kept change to 2,144 B.

**S1.6: Swap the heavy tin**
- *On screen:* *`printf` → `Log(str)`, `LogWithNum(str, num)`* · *floating point → fixed point* · *a library function → your own few lines* · *but well-tested libraries usually beat home-made ones*.

> When a library is large, trace who calls it. Some libraries come in whole if you use any part. Often a small replacement will do. Print-F handles every format there is, but a log function that takes a string and one number may be all you need. Floating point can often become fixed point. But don't write your own just because you can. A standard library is far better tested than yours will be.

*Animation, slide S1-6 · The tin and the pouch*
- A heavy steel **tin** labelled *print-F* sits on the kitchen scale; the readout is high. The lid opens on a whole nested cook set, and only one small spoon has ever been used: it's the only thing not dusty.
- The spoon moves into a light fabric pouch, *Log(str, num)*. The tin comes off the scale, the pouch goes on, and the readout drops.

**S1.7: Pause: function or macro?**
- *On screen:* `#define min3(x, y, z) (((x)<(y))?(((x)<(z))?(x):(z)):(((y)<(z))?(y):(z)))`; *macro: about 76 B for each use* · *function: 20 B for one call, then about 40 B for each call after*; *from how many calls is the function smaller?*; the ring.

> Here's a small one. Finding the smallest of three numbers takes a few comparisons. A macro pastes that code in wherever it's used. A function is stored once and called. In one measurement, each use of the macro added seventy-six bytes. The function added twenty for the first call, and about forty for each call after. From how many calls is the function smaller? <gap 4>

*Animation, slide S1-7 · Salt for every meal*
- Two rows of empty meal bags on the floor. In the top row, each bag has a space for its own salt sachet (the macro). In the bottom row, one salt shaker sits in the lid pocket, with a thin cord ready to run to each bag (the function). A question mark hangs between the rows. Then it's still.

**S1.8: Answer: two**
- *On screen:* table, *bytes added compared with writing it out by hand*: *macro 0 · 76 · 152* / *function 20 · 60 · 96*; *with size optimisation: macro −40 · 8 · 56* / *function −40 · −20 · 0*; *equal at one call, function smaller from two*.

> Two. At one call the macro is smaller. At two, it's seventy-six against sixty, and the gap grows with every call. With size optimisation, they tie at one call, and from two on the function wins. A macro is just the code typed out at every use. For a really tiny piece of code there may be no crossover at all. It depends on the chip and the compiler, so measure yours.

*Animation, slide S1-8 · Three meals in*
- The meal bags fill: each top-row bag gets its sachet, and the kitchen scale reads 0, 76, 152. The shaker goes in with its first cord, then two more: 20, 60, 96.
- Under them, two plain lines (**D3** scales) are drawn call by call and cross between one and two calls. A dashed pair for the size-optimised build starts together at one call and parts at two.

**S1.9: Leave the notes at home**
- *On screen:*
```c
#define MOTOR_LOG 1  // 0 compiles this file's logging out
#if MOTOR_LOG
#define Log(level, str)             Log(eMotorLog, (level), (str))
#define LogWithNum(level, str, num) LogWithNum(eMotorLog, (level), (str), (num))
#else
#define Log(level, str)
#define LogWithNum(level, str, num)
#endif
```
- *or: a number for each message, turned back into words by a script* · *other constants: compute them? compress them? store them elsewhere?*

> Debug messages are often the biggest constants of all. Switching logging off at run time doesn't remove the strings. Compiling it out does. Put a switch at the top of each file. At zero, every log call in that file becomes nothing, and its strings go too, though the code reads the same. Or give each message a number, and let a script turn the numbers back into words. And ask of every other constant: could it be computed, compressed, or stored elsewhere?

*Animation, slide S1-9 · The switch in the gutter*
- The code above. In its gutter, a small toggle beside `MOTOR_LOG` flips from 1 to 0. Down a long file of motor code, every `Log` line greys to nothing, while the lines around them stay. The kitchen scale under the file drops by the strings' weight.
- A thick wad of handwritten trail notes is swapped for a slim card of numbers, *#17, #42, #43*; the full notes stay pinned to a board at home, with a dotted line from each number to its words.

---

## S2. RAM: the lid pocket (~5.2 min) *[pp. 317–326, Figures 11-1 to 11-3]*

**S2.1: A crash is worse than an error**
- *On screen:* *out of code space: the linker tells you* · *out of RAM: random crashes* · *no `malloc`: every byte shows in the map*.

> Running out of RAM is worse. If the linker complains, be glad, because the other symptom is a device that crashes at random. And it's harder to see where RAM goes, so make it visible. Get rid of dynamic allocation, mal-lock. Memory handed out while the program runs never appears in the map file.

*Animation, slide S2-1 · Picked up on the way*
- The packing list says *8 KB*, and the pack's lid pocket weighs in to match. Then, along a short stretch of trail, things are picked up and pushed into the pocket: a stone, a pine cone, a found glove. None of them is on the list, and the scale and the list now disagree.
- A rule card is pinned to the lid, *nothing picked up on the way*. The found things are set down, and list and scale agree again.

**S2.2: Pause: does it fit?**
- *On screen:* *a heap of 30 bytes* · `ten = malloc(10)` · `five = malloc(5)` · `free(ten)` · `malloc(20)?`; the ring.

> Dynamic allocation has another problem. Take a heap of thirty bytes. Ask for ten, then five. Then give the ten back. Now ask for twenty. There are twenty-five bytes free. Does it work? <gap 4>

*Animation, slide S2-2 · Thirty loops*
- A strap of thirty numbered loops runs along the side of the pack. A ten-loop item clips on at the left, a five-loop item after it, and the first unclips and goes. A twenty-loop tent pole hovers above the strap. Then it's still.

**S2.3: Answer: no**
- *On screen:* *free 25 B, but in pieces of 10 and 15 → `malloc` returns `NULL`*; small table *allocated 0, 10, 15, 5 · free 30, 20, 15, 25 · largest piece 30, 20, 15, 15*; *also costs: housekeeping bytes, search time* · *instead: a pair of buffers that take turns, a ring buffer, a pool of same-sized chunks*.

> No. Twenty-five bytes are free, but in two pieces, ten and fifteen. There's no twenty in a row, so mal-lock returns null. That's fragmentation. A big heap suffers less, but small devices rarely have one. Every allocation also costs some memory for housekeeping, and time to search. Instead, give buffers a fixed job: a pair that take turns, a ring, or a pool of same-sized chunks. And if you find yourself rebuilding mal-lock, use the real one.

*Animation, slide S2-3 · Broken into squares*
- The tent pole tries the ten-loop gap, then the fifteen, and fits neither. The strap's loops turn into a `checkerboard` of used and free squares, reshuffling as more items come and go, until the free space is all small squares and nothing long fits anywhere.
- The strap is cleared and a row of identical pouches clips on, each exactly one chunk long. They come and go in any order, and every gap fits the next one.

**S2.4: RAM in the map**
- *On screen:* `.data  0x10000000  0x144` → *324 B: variables with starting values (the values are kept in flash too)* · `.bss  0x1b7c` → *7,036 B: variables that start at zero* · *8,192 − 7,360 = **832 B** left for the stack*.

> Back to the map. RAM shows up in two blocks. Dot data holds variables that start with a value. Those values are kept in flash too and copied over at start-up, so they cost twice. Dot B S S holds variables that start at zero. Here, that's three hundred and twenty-four bytes, plus seven thousand and thirty-six. Out of eight kilobytes, that leaves eight hundred and thirty-two for the stack, and nothing for a heap. Go for the biggest variables first.

*Animation, slide S2-4 · A pouch with a twin*
- The lid pocket (sky blue) opens, marked *8 KB*. A small pouch, *starts with a value*, goes in, and a dotted line runs from it down to an identical twin pouch in the main compartment (moss), which it's filled from at start-up.
- A large pouch, *starts at zero*, goes in beside it. What's left at the top of the pocket is shaded and labelled *stack: 832 B*.

**S2.5: Chalk the pocket**
- *On screen:* *1 fill the stack with a pattern, `0xDEADC0DE`* · *2 run everything* · *3 still there = never used* · *4 add 25%* · *for example: 520 B used → 650 B, of 832* · *avoid recursion*.

> How big must the stack be? Measure it. In a test build, fill the whole stack with a pattern you'd recognise, like hex dead code. Run the device through everything it does. Then see how much of the pattern is left. That part was never used. Make the stack about a quarter bigger than what you found, because stack overflows are miserable to track down. And avoid recursion. It can use up the stack before it finds the answer.

*Animation, slide S2-5 · Chalk dust*
- The inside of the lid pocket is dusted with chalk, stencilled over and over with `DEADC0DE`. The walk runs fast-forward; items go in and out from the bottom of the pocket and rub the chalk away.
- When it stops, the chalk is gone up to a clean high-water line: *520 B used*. A bracket adds a quarter above it, *650 B*, still under the top of the pocket, *832 B*.

**S2.6: Carry it on the hip belt**
- *On screen:* *registers: the processor's own few slots, the fastest memory* · `i++` → *load, add, store* · *parameters: four or fewer, the chip's natural size, by value* · *a structure: pass a pointer*.

> Some variables never touch RAM. Registers are the processor's own few slots of memory, and on many chips even adding one to a variable means: load it into a register, add, and store it back. Locals and parameters often live their whole lives in registers. Use four parameters or fewer, each the chip's natural size. Pass small values themselves, not their address, because anything with an address must sit in RAM. A structure is the exception: pass a pointer, or you'll have two copies.

*Animation, slide S2-6 · Four hip pockets*
- The pack's hip belt has four small pockets (R1's registers). Four items, *a, b, c, d*, slip into them and are used without stopping. A fifth has to go into the lid pocket, and the boots stop for a moment each time it's needed.
- A whole first-aid kit is handed over as a parameter: a translucent second kit appears beside the first. It fades, and a small tag reading *kit: in the lid* is handed over instead.

**S2.7: Hold it only while you need it**
- *On screen:*
```c
for (i = 0; i < MAX_ARRAY_LENGTH; i++) { array[i] = i; }
/* … work on array … */
for (i--; i >= 0; i--) { array[i] = i; }   // i kept alive through the work
```
→
```c
for (i = 0; i < MAX_ARRAY_LENGTH; i++) { array[i] = i; }
/* … work on array … */
for (i = 0; i < MAX_ARRAY_LENGTH; i++) { array[i] = i; }
```

> A variable holds a register for as long as its value still matters. Here, someone saved a moment by running the second loop backwards from where the first one stopped. But now the counter must survive all the work in between, holding a register the whole time. Start it fresh, and the compiler can forget it in between. Use each variable in a short stretch, and don't worry how many you have. To see if it worked, read the assembly the compiler made. And if you ever must write assembly, start from the compiler's, not a blank screen.

*Animation, slide S2-7 · The compass on the hip*
- A compass rides in one hip pocket while the first loop runs. In the first version it stays there through the long middle leg, *work on array*, and that pocket glows amber the whole way while another item waits in the lid.
- In the second version the compass goes back into the pack when the loop ends, the waiting item takes the pocket for the middle leg, and the compass comes back out for the second loop.

**S2.8: Pouch inside a pouch**
- *On screen:* two stacks side by side. *main calls first, first calls second*: main's locals · main's return address · parameters main→first · first's locals · first's return address · parameters first→second · second's locals. *first calls second as its last act*: main's locals · main's return address · parameters main→second · second's locals.

> Every call needs room on the stack: a return address, the parameters, and any locals that don't fit in registers. Registers are few, so when one function calls another, the first one's values make way, onto the stack. A long chain of calls makes a tall stack, and a flatter design keeps it short. One exception: if a function calls the next as the very last thing it does, the compiler can drop its frame, and the second returns straight to main. That's a tail call.

*Animation, slide S2-8 · Nested pouches*
- *main* opens a pouch in the lid pocket; inside it *first* opens a smaller one, and inside that *second*. With each, the lid pocket bulges higher, and the stack column beside it grows a frame, labelled as on screen.
- Replay: this time *first* hands over to *second* as it closes. Its pouch folds flat and is put away before *second* opens, and the lid rises only one pouch high.

**S2.9: Two ways to spend less stack**
- *On screen:* *macro: no call, no stack frame (a little more code)* · *global: always in RAM, slower than a register; but passed down a long chain, a parameter may be saved at every step*.

> Two trades go the other way. A macro makes no call, so it takes no stack at all: a little more code for less RAM, and more speed. And globals. Their bad name is mostly earned. They always take RAM, and they're slower than a local in a register. But if a value is only needed at the far end of a long chain, passing it down may save it on the stack at every step. As a global, it's stored once.

*Animation, slide S2-9 · A bottle past five cairns*
- The call chain is five cairns along a trail. A water bottle is carried past each, and at every cairn a translucent copy is left on top; the lid pocket's stack gauge rises a notch with each copy.
- Rewind. The bottle is clipped once to the outside of the pack (a global). The pack walks past the same five cairns, they stay bare, and the gauge doesn't move.

**S2.10: One pot, three jobs**
- *On screen:* *RAM: 4 KB (4,096 B)*; *display buffer 1,536 · communications 1,024 · sensor 1,024 · other variables 512 · stack 768 = **4,864 B**: doesn't fit* → *overlaid: 1,536 + 512 + 768 = **2,816 B***; *for example*; *one owner at a time: a union with an owner tag, or laid over each other by the linker*.

> Some buffers are big: a screen image, a communications buffer, a block of sensor samples. Are they ever all in use at once? A screen buffer sits idle between updates, and a big communications buffer may only matter when new code arrives. If they never overlap, let them share one block of RAM and take turns. Here, apart they don't fit in four kilobytes, and sharing, they fit easily. Add an owner tag, or let the linker overlay them. But now the parts are tied. Run two at once, and both break.

*Animation, slide S2-10 · The pot that's also a bowl*
- A cooking pot, a wash bowl and a mug stand on a ruler marked 4 KB, side by side, and run off its end.
- They nest into one pot, which now fits with room to spare. A small owner tag on its handle flips between *display*, *comms* and *sensor*. Then two try to use it at once: the pot spills, both contents in red.

---

## S3. Speed: time every leg (~2.1 min) *[pp. 326–331, Figures 11-4 and 11-5]*

**S3.1: Find the climbs first**
- *On screen:* *don't speed up the part that runs once* · *a profiler changes what it measures* · *use the one you have; if not, build one*.

> Speed is the hardest thing to win back, so first find where the time goes. Halving start-up time is pointless if start-up runs once and the main loop runs forever. Use your compiler's profiler if it has one, or build a simple one. But any profiler changes the timing it measures. The closer you watch one piece of code, the more you disturb the rest.

*Animation, slide S3-1 · The route map*
- A route card lies on a map. `contourLines` draws the terrain under it: wide, lazy rings around a flat stretch labelled *start-up*, and lines crowding tight around a switchback labelled *main loop*.
- A small stopwatch slides along the route, hesitates over the flat start, and settles on the switchback.

**S3.2: A pin for every step**
- *On screen:* four traces, *pin 1 wait for data · pin 2 read · pin 3 transform · pin 4 display write*; *wait: 18, 12, 6, 0 ms* · *display write: 46 of every 56 ms* (*for example*).

> The simplest profiler is a spare output pin and an oscilloscope. Set the pin high when a function starts and low when it ends. Here a loop waits for data, reads it, transforms it and writes it to a display, with a pin for each step. The wait shrinks every round, until the data is already there when the display finishes. The loop is falling behind, and the traces show why: the display write takes most of every round.

*Animation, slide S3-2 · Calipers on the trace*
- Four square-wave traces draw themselves left to right in scope green. A pair of **calipers** measures the high part of the *wait* trace on each round: 18, 12, 6, then the jaws close on nothing.
- The calipers move down to the *display write* trace and open wide: *46 of 56 ms*.

**S3.3: A stopwatch on one leg**
- *On screen:*
```c
profile.start = TimeNow();
ImportantFunction();
profile.end = TimeNow();
profile.sum += profile.end - profile.start;
profile.count++;
```
- *1 run: 10 ms · 1,000 runs: 10,435 ms → 10.4 ms each* · *test it: time nothing, get 0* · *or start once, and time whole passes of the loop*.

> With few interrupts, time it in code. Read the clock, call the function, read the clock again, and add the difference to a total, a thousand times over. With a millisecond clock, one run says ten. A thousand add up to ten thousand, four hundred and thirty-five: ten point four each. The function should last at least ten ticks. To test the profiler, time nothing: you should get zero. Or start the clock once and time whole passes of the loop, to see how quickly it can respond.

*Animation, slide S3-3 · The lap counter*
- A loop of trail with a **lap counter** at the start line. Each lap the counter clicks, and a coarse stopwatch that only shows whole milliseconds says *10*. The total wheel rolls up to *10,435* and a fraction bar divides it by *1,000*: *10.4*.
- The trail is taken away; the stopwatch starts and stops with nothing between, and reads *0*.

**S3.4: Snapshots at odd moments**
- *On screen:* *a timer at an odd rate: 1.7 Hz, if others run at 10 and 15 Hz (not 1, 2, 3 or 5)* · *each tick: save the return address* · *look it up in the map, and count* · *display write 62% · wait 15% · transform 14% · read 9%* (*for example, 1,000 samples*).

> With lots of interrupts, sample instead. Set a timer at an odd rate that doesn't line up with any other: one point seven times a second, say, if the others run at ten and fifteen. Each time it fires, save the address the code will return to. That's where the processor was. Then look each address up in the map file, and count. Each function's share of the samples is its share of the time. It costs a little everywhere and a lot nowhere, so it can stay in the code.

*Animation, slide S3-4 · Around the clock face*
- One round of the main loop is a clock face (a **D3 `lineRadial` radial timeline**, untried in the gallery), with arcs for *wait*, *read*, *transform* and *display write*, their lengths still unknown. A tiny camera clipped to the pack's strap snaps at uneven moments, and each snapshot lands as a tick at the point of the round it caught.
- The face starts heavily `pixelate`d and sharpens as ticks build up, until the *display write* arc is plainly most of the circle. A faint ghost camera at 2 Hz is shown beside it: all its ticks land at the same angle.

---

## S4. Speed: make the loop faster (~4.7 min) *[pp. 331–337]*

**S4.1: Keep the snacks in the hip pocket**
- *On screen:* *1 optimiser on · 2 busy values in registers · 3 mind the memory* · *flash with 4 wait states: 4 idle cycles per fetch* · *a pipeline hides some, until a branch or a call* · *copy a hot function to RAM (for example a `ramfunc` keyword)*.

> Take the easy wins first: turn on the optimiser, and keep busy values in registers. Then look at memory. Flash is often slower than the processor. With four wait states, every new instruction costs four idle cycles. A pipeline fetches ahead and hides some of that, until a branch or a call breaks the flow. So copy a function that matters into faster RAM. Many compilers have a keyword for it. Look in the compiler's manual.

*Animation, slide S4-1 · Snack at the bottom*
- A snack bar is packed at the bottom of the main compartment. Each time it's wanted, the boots stand still while it works its way up through four layers of gear, and a small clock in the corner ticks once per layer: *1, 2, 3, 4*.
- It moves to a hip pocket and is taken at walking pace. Ahead, the next bar is already half out of the pocket, until the trail forks and the boots turn the other way: the bar slides back in, wasted.

**S4.2: The same bits, read two ways**
- *On screen:* *on a 32-bit chip, an 8- or 16-bit local may cost an extra instruction each time* · *stick to one type* · `-1 < 1u` → ***false***: *−1 becomes 4,294,967,295*.

> Match your variables to the size of the processor. On an eight-bit chip, big variables are obviously slow. On a thirty-two-bit chip, small ones can be slow too: the compiler has to stretch or trim them after each step. Stick to one type for most of the work, because every conversion costs time. And be careful with signed and unsigned. Compare minus one with an unsigned one, and minus one turns into four billion, which is bigger.

*Animation, slide S4-2 · The top bit spreads*
- A 32-cell register. An 8-bit value, `1111 1111` (−1), sits in the bottom eight cells. To use it, its top bit is copied up into all 24 cells above, one byte at a time, with a counter: *+1 instruction*.
- The same 32 ones are now read as unsigned: the label beside them rolls from *−1* to *4,294,967,295*, and a small *1* beside it is suddenly the smaller number.

**S4.3: A display driver**
- *On screen:* *240 × 320 pixels × 16 bits, sent a byte at a time over 8 wires: **153,600 B** a screen*;
```c
void LcdWriteBuffer(uint16_t* buffer, uint16_t bufLength) {
  int i = 0;
  while (bufLength) {
    LcdWriteBus(buffer[i] & 0xFF);         // lower byte
    LcdWriteBus((buffer[i] >> 8) & 0xFF);  // upper byte
    i++;
    bufLength--;
  }
}
void LcdWriteBus(uint8_t data) {
  IoClear(LCD_SELECT_N);           // select the chip
  IoWriteBusByte(LCD_BUS, data);   // write to the I/O lines
  IoSet(LCD_SELECT_N);             // deselect the chip
}
```

> Let's speed up something real: a display driver. Two hundred and forty by three hundred and twenty pixels, sixteen bits each, sent a byte at a time over eight wires. That's a hundred and fifty-three thousand, six hundred bytes a screen, and it must be done before the screen redraws, or the picture tears. The driver splits each pixel into two bytes, and sends each through a small function that selects the display chip, writes the byte, and lets the chip go.

*Animation, slide S4-3 · Off, out, on*
- For every item taken out, the rucksack comes off the boots (*select*), one item is lifted out (*write*), and the rucksack goes back on (*deselect*). A **buckle counter** in the corner races upward past 1,000 as the cycle speeds up into a blur, with *307,200* written at the end of its scale.

**S4.4: Look at the whole chain**
- *On screen:*
```c
void LcdWriteBuffer(uint16_t* buffer, uint16_t bufLength) {
  int i = 0;
  IoClear(LCD_SELECT_N);                       // select once
  while (bufLength) {
    IoWriteBusByte(LCD_BUS, buffer[i]);        // lower byte
    IoWriteBusByte(LCD_BUS, buffer[i] >> 8);   // upper byte
    i++;
    bufLength--;
  }
  IoSet(LCD_SELECT_N);                         // deselect once
}
```
- *select and deselect: 307,200 times → 2* · *next link, `IoWriteBusByte`: make it a macro, or reach past the I/O module?*

> Selecting and releasing the chip for every byte is silly. The small function has to, because it can't see what's around it. The buffer function can. So it selects once, sends everything, and releases once. That's one link cut from the chain, and no compiler could have done it for you. The price: two copies of the same steps, so leave a note in each. The next link is the module that drives the pins. A macro keeps that boundary. Reaching past it is faster, and costs portability.

*Animation, slide S4-4 · Pack off once*
- The rucksack comes off once. Everything is lifted out in one smooth run, and it goes back on once. The buckle counter stops at *2*.
- A **sticky note** is pinned across the two functions on screen, linking them: *same steps as LcdWriteBus: change both*.

**S4.5: Think like the processor**
- *On screen:* two step lists for one pixel. *With an index* (16): copy pointer from stack · add index · read · AND · save index · call · restore index · (again, plus shift) · increment index. *With a pointer* (12): read · AND · save pointer · call · restore pointer · (again, plus shift) · increment pointer. *A rough count, for example*.

> Now pretend to be the processor. For each pixel, the indexed version fetches the buffer's address, adds the index, reads, masks, saves the index, makes the call, and restores it. Then all that again for the upper byte. Walk a pointer along the buffer instead, and the address is already in hand. In this rough count, sixteen steps become twelve. A good compiler may get there alone. The lesson: write code that makes the fast route easy to see.

*Animation, slide S4-5 · The peg on the list*
- Two copies of a long gear list. On the left, for every item a finger goes back to the top of the list and counts down to the row it wants (*fetch the address, add the index*). On the right, a **clothes peg** sits on the current row and just slides down one each time.
- A tally under each stops at *16* and *12*.

**S4.6: Less work inside the loop**
- *On screen:*
```c
void LcdWriteBuffer(uint16_t* buffer, uint32_t bufLength) {
  uint8_t *byteBuffer = (uint8_t *) buffer;  // only if the byte order matches
  bufLength = bufLength * 2;                 // now counts bytes
  IoClear(LCD_SELECT_N);
  while (bufLength) {
    IoWriteBusByte(LCD_BUS, *byteBuffer);
    bufLength--; byteBuffer++;
  }
  IoSet(LCD_SELECT_N);
}
```
- *no shifts, no masks* · *count down to zero* · *no ifs inside the loop* · *length widened to 32 bits: a screen is 76,800 pixels*.

> Next, do less inside the loop. A shift and a mask are cheap, but here they happen seventy-six thousand times a screen. Treat the buffer as plain bytes, and send them in order. That works only if the chip stores each pixel's two halves in the order the display wants, so it's no longer portable. Keep ifs out of the loop: they upset the pipeline. Count down, because comparing with zero is cheaper. And a sixteen-bit length can't count a whole screen, so widen it.

*Animation, slide S4-6 · Already in order*
- On the left, each 16-bit pixel tile is cracked into two bytes with a small hammer on every pass (*shift, mask*). On the right, the bytes already lie in a row and simply walk out of the pack in order.
- Briefly, the row is shown on a chip that stores the halves the other way round: each pair arrives swapped, outlined in red. Then back.

**S4.7: Pause: how much faster?**
- *On screen:* *each pass: about 10 instructions to send one byte; 2 of them are the loop's own (count down, check for zero)* · *unroll: send two bytes each pass* · *how much faster?*; the ring.

> Now the loop itself. Say each pass takes about ten instructions to send one byte, and two of those are the loop's own: counting down, and checking for zero. The number of bytes is even, so send two per pass, and check half as often. How much faster is that? <gap 4>

*Animation, slide S4-7 · A glance at every step*
- A line of boot prints; at every print a small map icon shows the boots stopping to check it. A tally beside it reads *2 of 10*. Then it's still.

**S4.8: Answer: about ten percent**
- *On screen:* *before: two bytes = 2 × 10 = 20* · *after: 8 + 8 + 2 = 18* · ***10% faster*** (*half the overhead is still there*);
```c
  // bufLength still counts pixels: two bytes a pass
  IoClear(LCD_SELECT_N);
  while (bufLength) {
    IoWriteBusByte(LCD_BUS, *byteBuffer); byteBuffer++;
    IoWriteBusByte(LCD_BUS, *byteBuffer); byteBuffer++;
    bufLength--;
  }
  IoSet(LCD_SELECT_N);
```
- *double the count as well, and it sends twice the buffer*.

> About ten percent. Two bytes used to cost twenty instructions. Now they cost eight, plus eight, plus the loop's two, once: eighteen. Half the overhead is gone, not all of it. One trap: the count must now stay in pixels. Double it as before, and the loop sends twice the buffer, reading right past its end. And don't bother trimming the code before or after the loop. That runs once. The loop runs seventy-six thousand times.

*Animation, slide S4-8 · Every other step*
- The same line of boot prints, now with a map check only at every second print; the tally runs *20 → 18*.
- A red ghost trail of prints carries on past the hut that marks the end of the buffer, onto blank map, then is pulled back to the hut.

**S4.9: Unroll it all?**
- *On screen:* `IoWriteBusByte(LCD_BUS, *byteBuffer); byteBuffer++;` × ***153,600*** · *no loop, no checks: fastest, and enormous* · *trades run both ways: short of code space? roll loops back up, turn macros back into functions*.

> Why not go all the way? A whole screen with no loop: the same line written out a hundred and fifty-three thousand, six hundred times. No counting, no checking. It would be faster, and it would fill your flash many times over. Unrolling trades code space for speed, and so does a macro. The trade runs both ways. Short of code space? Roll loops back up, and turn macros back into functions.

*Animation, slide S4-9 · One line, everywhere*
- One line of code on a card. `tile` repeats it across the frame as the camera pulls back, until it is a fine texture filling the whole screen.
- The dry bag from S1-2 appears in the corner, and its moss fill shoots past the 32 KB mark and off the top of the frame.

---

## S5. One puzzle, three answers (~1.4 min) *[pp. 337–338, 340–341]*

**S5.1: Pause: reverse a byte**
- *On screen:* *reverse the order of the bits in a byte* · `0xB4 = 1011 0100` → `?`; the ring.

> Here's a puzzle that shows all three resources at once. Reverse the order of the bits in a byte, so the first bit becomes the last, and so on. Try it on hex B four: one, zero, one, one, zero, one, zero, zero. What do you get, in hex? <gap 4>

*Animation, slide S5-1 · Stones on a ledge*
- Eight stones on a narrow ledge, dark for 1 and pale for 0: `1011 0100`. A thin mirror line stands at the ledge's end, and an empty ledge lies beyond it. Then it's still.

**S5.2: Answer: hex 2D, the plain way**
- *On screen:* `0010 1101 = 0x2D`;
```c
uint8_t SwapBitsInByte(uint8_t input) {
  uint8_t output = 0;
  for (uint8_t i = 0; i < 8; i++) {    // for every bit in the byte
    if (input & (1 << i)) {
      output |= 1 << (7 - i);
    }
  }
  return output;
}
```
- *small, clear, 8 passes*.

> Hex two D: zero, zero, one, zero, one, one, zero, one. The plain way is a loop. Look at each of the eight bits in turn, and if it's set, set the matching bit at the other end. Small and clear, and that's where to start: correct first, fast later. Run a couple of values through it in your head before you trust it.

*Animation, slide S5-2 · Across the mirror*
- One by one the stones hop over the mirror line to their mirror places on the far ledge, the first landing last; a tally counts eight hops. The far ledge reads `0010 1101`, `0x2D`.

**S5.3: Spend what you have spare**
- *On screen:*
```c
uint8_t SwapBitsInByte(uint8_t val) {
  val = ((val & 0x55) << 1) | ((val & 0xAA) >> 1);  // swap neighbours
  val = ((val & 0x33) << 2) | ((val & 0xCC) >> 2);  // swap pairs
  val = ((val & 0x0F) << 4) | ((val & 0xF0) >> 4);  // swap halves
  return val;
}
```
```c
static const uint8_t lookup_table[256] = {0x00, 0x80, 0x40, 0xC0, /* … */ 0x7F, 0xFF};
uint8_t SwapBitsInByte(uint8_t input) { return lookup_table[input]; }
```
- *loop: smallest, slowest · swaps: 3 steps, no loop, one register fewer · lookup table: one read, 256 B (in flash, or built in RAM at start-up)*.

> There are faster ways. Swap neighbouring bits, then neighbouring pairs, then the two halves. Three steps, no loop, no second variable, so one register fewer. Or, if you can spare two hundred and fifty-six bytes, use a lookup table: work out the answer for every byte once, and just read it. Many algorithms come like this, large and fast with tables, or small and slow without. Make the table static, or the compiler may rebuild it on the stack at every call. Each answer spends a different resource. The best one uses what you have spare.

*Animation, slide S5-3 · Three ways across*
- The stones of `1011 0100` swap in three moves, all pairs at once each time: neighbours (`0111 1000`), pairs (`1101 0010`), halves (`0010 1101`).
- Beside it, a 16 × 16 grid of 256 cells; a finger goes straight to cell `B4` and reads `2D`.
- Under the three answers, three small gauges in the resource colours (code space, RAM, time) settle at different levels.

---

## S6. Close (~1.1 min) *[pp. 337–339]*

**S6.1: A budget, not a contest**
- *On screen:* *what you have: code space, RAM, processor time* · *what you spend: your time* · *ties between parts are traps* · *first 10%: easy · next 10%: about twice as long* · *safety products: a bigger margin*.

> Think of it as a budget. Code space, RAM and processor time are what you have. Your time is the money you spend to turn one into another, and every shortcut that ties two parts together leaves a trap for the next person. The first ten percent of savings is usually easy. The next ten takes about twice as long. So set a target, and stop there. In medical and safety products, leave a much bigger margin: even a one-line change means a mountain of testing.

*Animation, slide S6-1 · The climb gets steeper*
- A hand-drawn elevation profile (**Rough.js**): a trail in legs, each leg buying another 10% saving, each taking twice as long as the one before: *1, 2, 4, 8 hours* (*for example*).
- A small flag, *target*, is planted at the end of the second leg. The trail beyond it fades out.

**S6.2: Weigh it first**
- *On screen:* *Weigh it: the map file. · Time it: the profiler. · Trade on purpose, biggest first. · Leave room from the start.*

> So before you cut anything, weigh it. The map file tells you where the code space and RAM go. A profiler tells you where the time goes. Then trade on purpose, biggest first, and write down what each change bought. Best of all, don't end up here. Choose parts with room to spare, watch the budget all through development, and keep a margin at the end. You'll need it for the bug that turns up the week before you ship.

*Animation, slide S6-2 · Room in the lid*
- The rucksack from S0-1, now beside its packing list, every line weighed, some struck through. The lid closes easily, with a hand's width of space left at the top, labelled *margin*.
- The boots set off along the route card's trail, and the last frame holds on that empty space in the lid.

---

## Appendix A: Corrections and checks

`check/check.py` recomputes everything below (101 checks pass). Page numbers are PDF pages.

1. **The unrolled loop sends twice the buffer (correction, p. 336).** The unrolled `LcdWriteBuffer` keeps `bufLength = bufLength*2` from the byte version, but now sends two bytes a pass. It sends 4 bytes per pixel and reads past the end of the buffer. S4.8 leaves the count in pixels and says why.
2. **The unrolling saves 10%, not 20% (correction, p. 336).** With about 10 instructions a byte, 2 of them loop overhead, unrolling by two makes two bytes cost 8 + 8 + 2 = 18 instead of 20. The source's "10 to 8" would need all the overhead removed. S4.8 says about ten percent.
3. **A 16-bit length can't count a screen (correction, pp. 331–336).** `bufLength` is `uint16_t`; a 240 × 320 screen is 76,800 pixels (more than 65,535), and doubling overflows above 32,767 pixels (40,000 pixels would become 14,464 bytes). S4.6 widens it to `uint32_t` and says so.
4. **The second driver uses `i` uninitialised (correction, p. 333).** `int i;` has no value; it also has the typo `buffLength--`. Several listings lack the semicolon after `IoSet(LCD_SELECT_N)`, and `IoWriteBusByte` has no return type. The code on screen is corrected.
5. **The pointer walkthrough doesn't drop anything (correction, pp. 334–335).** The "pointer" step list still copies the pointer from the stack, still adds the pointer to `i`, and still increments `i`, so it is longer than the indexed one. S4.5 removes those steps: 16 become 12. It is labelled a rough count.
6. **The two logging macros disagree (correction, p. 317).** In the `#else` branch, `LogWithNum(level, str)` takes two arguments, so every three-argument call would fail to compile when logging is off. S1.9 shows `LogWithNum(level, str, num)`.
7. **The map snippets don't agree with each other (p. 320, p. 309).** `.data` and `.bss` are both shown starting at `0x10000000`, and the `i2c.o` block at `0x10001bb4` lies past the end of a `.bss` of `0x1b7c` that starts there. It fits if `.bss` starts after `.data`, at `0x10000144`. On p. 309, `kBackgroundInfo` (`0x7b8a`) and `kBorderInfo` (`0x7bf4`) lie outside the `.rodata` block `0x7ab8 + 0x6a`; the two symbols are exactly `0x6a` apart, so the block's start looks misprinted. The video shows sizes, not those addresses.
8. **Fill for a five-character string (p. 309).** A five-character C string is six bytes with its terminator: 1.5 words, two bytes of fill, not three. S1.4 says "constants end partway through a word" without the count.
9. **Brackets in the bit-reversal loop (p. 340).** The source says the brackets in `1 << (7-i)` matter because shifts bind more loosely than subtraction. That looser binding is exactly why `1 << 7 - i` already means `1 << (7 - i)`: here the brackets only help the reader. The video doesn't make the claim.
10. **The lookup table should be `static` (p. 340).** `const uint8_t lookup_table[256]` declared inside the function is, strictly, an automatic object that a compiler may build on the stack at every call. S5.3 shows `static const`.
11. **"Fewer than four" parameters (p. 321)** is followed by "four 32-bit variables". S2.6 says "four or fewer".
12. **"Tail recursion" (pp. 324–325)** is described, correctly, as not recursion at all: the usual name is a tail call. S2.8 uses that.
13. **The size table's crossover (p. 316).** With size optimisation, macro and function tie at one call (−40 each); the function is smaller from two calls. The source's "one call with" is read that way in S1.8.
14. **Invented numbers.** The I/O-line timings (S3.2), the sample shares (S3.4), the stack measurement (S2.5), the overlay sizes (S2.10) and the doubling hours (S6.1) are invented and tagged *for example*. The 1.7 Hz timer lands at 17 different points of both the 10 Hz and the 15 Hz cycles; 1, 2, 3 and 5 Hz always land at the same point.
15. **Doubtful claims left out.** `__aeabi_ldiv0` is called a 4-byte wrapper "jumping to another function"; under the processor's run-time conventions it is the divide-by-zero handler. The `l` in these helpers means 64-bit, not `long`; S1.3 says "one routine for signed division". The claim that replacing `abs()` removes floating-point maths is doubtful (`abs` is an integer function in C); S1.5's scorecard keeps the row's name, and the narration says only "one library function". The heap search is "usually a binary search" in the source; small allocators usually walk a free list; S2.3 says only "time to search". `12,243` lines (p. 337) is a joke; a whole screen is 153,600 lines (S4.9).
16. **Checked and right:** Table 11-1 (all totals, hex and freed bytes); Table 11-2's per-call costs; Figure 11-1's three rows; `0x7ccd` = 31,949 (= Table 11-1's code size) and `0x144` = 324 (= its data); 0x20c = 524 bytes, 2.9 × `main`; 10,435 ms / 1,000 = 10.4 ms; `-1 < 1u` is false; all three bit-reversal versions agree on all 256 bytes, and the table begins `00 80 40 C0` and ends `7F FF`.

## Appendix B: Spoken forms (ElevenLabs)

| Written | Narration spelling |
|---|---|
| `.map` file | "map file" |
| `0x8000`, `0x7ccd` | "hex eight thousand", "hex seven C C D" |
| `.text`, `.data`, `.bss` | "dot text", "dot data", "dot B S S" |
| `memcpy` | "mem-copy" |
| `printf` | "print-F" |
| `malloc` | "mal-lock" |
| `NULL` | "null" |
| `0xDEADC0DE` | "hex dead code" |
| `-Os` | not spoken ("optimise for size") |
| `i++` | "adding one to a variable" (no lone letter) |
| `ramfunc` | not spoken ("a keyword") |
| `-1 < 1u` | "minus one", "an unsigned one" |
| 4,294,967,295 | "four billion" |
| 153,600 | "a hundred and fifty-three thousand, six hundred" |
| 76,800 | "seventy-six thousand" |
| `0xB4`, `0x2D` | "hex B four", "hex two D" |
| `1011 0100` | "one, zero, one, one, zero, one, zero, zero" |
| 1.7 Hz | "one point seven times a second" |
| 10.4 ms | "ten point four" |
| I/O | not spoken ("output pin") |
| LCD | not spoken ("display") |

## Appendix C: Build plan

- Current Remotion layout, script as data with `{cue}` marks and `<gap 4>` at the four pauses (S1.7, S2.2, S4.7, S5.1). During each countdown, hold the frame number and freeze any simulation.
- Draw the rucksack once as layered SVG (lid pocket, main compartment, four hip-belt pockets, boots) and reuse it; the three.js model in S1-1 is a separate low-poly version, used only there.
- Take every number on screen from `check/values.json`, written by `check/check.py`. Scale drawings (S1-2 dry bag, S1-3 tower, S2-4 lid pocket, S2-10 ruler, S3-2 traces, S3-4 clock face, S1-5 stream) are computed, never drawn by eye.
- **Libraries.** three.js + `@remotion/three` with `--gl=angle` (S1-1, the T09 dissolve shader on the shell, `DoubleSide` so the inside shows); Matter.js baked drop (S0-1); D3 `stack` (also with the stream offset), scales and `lineRadial` (S1-3, S1-5, S1-8, S3-4); Rough.js with a fixed seed, drawn once and moved (S6-1). Check `node_modules` is not the shared link before installing.
- **Layout.** Nothing under the top-left chapter pill (y < 100) or on the progress bar (y ≥ 1030). Body text at least 26 px, labels at least 20 px, code at least 26 px. A paper-coloured backing behind any text over busy art (the contour map, the scorecard, the tiled code). The packing-list strip (R2) sits bottom right, clear of the progress bar.
- **Code slides** (S1.9, S2.7, S4.3, S4.4, S4.6, S4.8, S5.2, S5.3): light the line being spoken; at most 14 lines a card; long listings scroll by cue, never shrink below 26 px.
- Look at every `@end` frame with real timing before the full render.

## Appendix D: Decisions

- **Title.** *Weigh It First* is a working title. Alternatives: *Doing More with Less*; *Every Byte Has a Weight*; *Pack Light*.
- **One video or two.** It splits cleanly after S2 into *Weigh It First* (code space and RAM, ~10½ min) and *Time Every Leg* (profiling and the loop, ~9 min). Recommended: keep it as one, since the closing budget idea needs all three resources side by side.
- **The bit-reversal puzzle** (S5) is presented as a puzzle, not as anything else. It is a good closing showcase of the three-way trade; cut it if time is short (~1.4 min), and move the lookup-table sentence to S4.9.
- **Cuts if time is short,** in order: S5 entire (~1.4 min); S2.9 (~30 s); S1.6 (~30 s); S4.2 (~30 s).
- **Narration estimate** at 13.5 characters a second: 15,940 characters of narration, 19 min 41 s spoken, plus 16 s of pauses and about 23 s of scene gaps: **about 20 min 20 s**. If the voiced pass runs long, take the first cut above (S5), which brings it to about 19 min.

## Appendix E: Coverage of the source

| Source (PDF pages) | Beats |
|---|---|
| p. 306 opening: fragility, development time, bigger chip | S0.1, S0.2 |
| pp. 307–309 map file, part 1 (libraries, globals, discarded code, memory configuration, function sizes, read-only data, fill) | S1.1–S1.4 |
| p. 310 size optimisation | S1.5 (the warning is cut) |
| pp. 310–312 scorecard (Table 11-1) | S1.5 |
| pp. 312 libraries | S1.6 |
| pp. 313–317 functions versus macros (Example 11-1, Table 11-2) | S1.7, S1.8 |
| p. 317 constants and strings | S1.9 |
| pp. 317–319 removing malloc, fragmentation (Figure 11-1) | S2.1–S2.3 |
| p. 320 map file, part 2; measuring the stack | S2.4, S2.5 |
| pp. 321–322 registers, parameters, scope, reading the assembly | S2.6, S2.7 |
| pp. 323–325 function chains, tail calls (Figure 11-2) | S2.8, S2.9 |
| p. 325 globals versus stack | S2.9 |
| pp. 325–326 memory overlays (Figure 11-3) | S2.10 |
| p. 326 need more speed, profiling | S3.1 |
| pp. 327–328 I/O lines and a scope (Figure 11-4) | S3.2 |
| pp. 328–331 function timer, response timer (Figure 11-5) | S3.3 |
| p. 331 sampling profiler | S3.4 |
| pp. 331–332 compiler, registers, memory timing | S4.1 |
| p. 332 variable size, signed and unsigned | S4.2 |
| pp. 332–334 function chains in the display driver | S4.3, S4.4 |
| pp. 334–335 thinking in instructions | S4.5 |
| p. 335 less maths in loops, counting down | S4.6 |
| pp. 336–337 loop unrolling | S4.7–S4.9 |
| p. 337 the economics aside | S6.1 |
| pp. 337–338 lookup tables, assembly | S5.3 (tables), S2.7 (assembly) |
| pp. 338–339 summary: margins, diminishing returns, plan early | S6.1, S6.2 |
| pp. 340–341 reversing the bits in a byte | S5.1–S5.3 |

**What was cut, and why.** The chapter is 36 pages; the video keeps one worked thread per resource and drops the rest.
- *Named tools and references:* the reduced C library and its site, the compiler-exploring website, the application note, the free memory-patterns book and the bit-tricks book (named products, sites and people).
- *Anecdotes with people:* the sandwich-making exercise with children and the thanks to named people; the economics aside's thanks.
- *Map-file detail:* the list of included files, "discarded input" code, debug information, the "Allocating common symbols" list and the tip of making locals global for a while so the map shows them, the address-difference note, and the script that draws function sizes as cells (used as the animation in S1-3 instead).
- *The optimisation warning* (uninitialised variables and missing `volatile` showing up once the optimiser is on, and rare legal features a compiler refuses): true and useful, but a debugging aside in a part about size; cut for time.
- *Garbage-collected languages* (one sentence; not the audience).
- *The `register` keyword* (ignored by compilers; no action to take).
- *The structure of the response timer's code* (S3.3 describes it in one sentence instead of a second listing).
- *Non-maskable interrupts and nested-interrupt requirements* of the sampling profiler (detail beyond a first profiler).
- *The economics aside* is kept only as S6.1's "budget" framing; futures and stock are left out.
- *The full step-by-step instruction listings* are reduced to the two counted lists in S4.5.
- *Lookup tables* get no beat of their own: S5.3 shows one at work and says where tables can live; the switch-statement tip and the networking example are left out.
- *The sampling profiler's output step* (stopping the timer and dumping the buffer) and the list-file compiler option are left as implied.
