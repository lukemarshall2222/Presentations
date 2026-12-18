# Good Enough to Steer By *(working title)*
### Arithmetic on a small processor: what each operation costs, how much precision you really need, and how to get answers that are accurate enough with adds, shifts, tables and fractions kept as whole numbers

*An outline for one video on Chapter 12, "Math", of Elecia White,* Making Embedded Systems, *2nd ed. (O'Reilly, 2024): `material/Making-Embedded-Systems-2e.pdf`, PDF pp. 342–382. The printed page number is one less. Figures 12-1 to 12-10 were read from the rendered pages, and the signal in Figures 12-1 to 12-3 was read back point by point and recomputed. Bracketed page tags are for the builder only. `check/check.py` recomputes every number on screen (188 checks pass) and writes `check/values.json`.*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

**Video (2026-12-18).** Rendered: 41 scenes, 19:29, voiced by Clyde on eleven_v4. The MP4 is `out/good-enough-to-steer-by.mp4`, with `chapters.txt` and captions (`good-enough-to-steer-by.srt`) beside it. The player page is `deck/index.html` and the storyboard is `storyboard/index.html` (its stills were deleted after the render).

- **It is standalone.** It assumes no other video and never mentions one.
- **It never points at its source.** Not "the book", "chapter", "section", "page", "figure", "the author" or "interview". No forward references.
- **No people.** No one is named, credited or drawn. Technical terms that carry a name (Taylor series, Horner's scheme) are used as terms only. No named products, vendors or websites: maths libraries are "your chip maker's maths library".
- **Nothing is compiled or run.** Code on screen is the source's own, corrected where it's wrong (Appendix A), or a one-line sketch labelled *sketch*. Every result was recomputed in Python, with C's rounding modelled.
- **Short gaps between scenes,** about 0.6 s. **Four pause beats** (S3.2, S4.5, S5.4, S6.4), each with the 4-second countdown ring. Nothing else moves during a countdown.
- **One animation per slide,** written under its beat. No device is used twice, apart from the recurring elements below and the named callback in S7.3.
- **The world is a ship's chart room in the age of sail.** The navigator has no calculator: only books of tables, dividers, a slide rule, a parallel rule, a ruled log book, a traverse board, sand glasses and a lamp. Precomputed answers are the almanac, a running average is the speed log, scaling is the chart's scale, and fixed point is the agreed number of places on every page. The navigator is never drawn: instruments move by themselves, as if handled off-screen. The sea is never shown; everything happens inside the room. Code, numbers and graphs stay plain. Everything from the chart room is tagged *illustration*.

**Recurring elements** (not counted as devices)

| | Element | Meaning |
|---|---|---|
| R1 | **The reckoning strip** | A narrow ruled strip at the right edge that tallies the operations in the sum on screen: + and ≫ in ink, × in brass, ÷ in red, floating point in deep red |
| R2 | **The tolerance vernier** | A brass vernier, bottom right, with the error you can afford as a green band and the current error as a needle |
| R3 | **The log column** | The ruled column of readings in the log book, one per row (S2.1 to S3.1): the 50 readings recovered from the source's averaging graphs |
| R4 | **The countdown ring** | Pause beats only |

**Heavy effects, each used once for one meaning**

| Effect | Slide | Meaning |
|---|---|---|
| `paper` | S3-4 | A published method: a page somebody else has already worked through |
| `liquidContours` | S4-4 | The error of a series across its input range, drawn as a chart of safe water |
| `levels` | S4-7 | Spreading a narrow range of values across all the levels there are |
| `barrelDistortion` | S4-8 | The scale factor squared: the numbers swelling out of their frame |
| `lut` | S5-1 | An answer read from a table, in steps |
| `gridlines` | S6-3 | A fixed-point number sits on a grid line, and each extra bit halves the grid |

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About 20 min 50 s: 8 parts, 41 beats, four 4 s pauses. Narration is 16,316 characters, about 20.1 min at 13.5 characters a second; the pauses and 0.6 s gaps add about 40 s |
| **Audience** | A programmer who can write C for a microcontroller and now has a formula to run on a part with no floating-point hardware |
| **Thesis** | A small processor adds and shifts quickly, multiplies fairly quickly, divides slowly, and does floating point very slowly unless it has the hardware. Accuracy matters; precision beyond it is waste. Once you know the range of your inputs and the error you can afford, you can trade unneeded precision for cycles and memory: keep sums instead of averages, pick a better-behaved algorithm, rearrange the formula, cut a series short, swap a division for a multiply and a shift, read answers from a table, and carry fractions as whole numbers with an agreed scale. Every trick adds error, so measure it |
| **One-line answer** | Know your range and your error budget, then add, shift and look it up |

**Terms, each explained once where it first appears**
- **Accuracy**, **precision**. **Floating-point unit (FPU)**, **multiply-accumulate**. **Shift**, **power of two**.
- **Truncation**. **Rolling average**, **block average**, **exponential average**, **median**. **Variance**.
- **Factoring**, **Horner's scheme**, **Taylor series**, **radians**. **Scaling**.
- **Lookup table**, **implicit** and **explicit input**, **linear interpolation**.
- **Binary scaling** (fixed point, **Q numbers**), **numerator**, **shift**, **overflow**.
- **Inference**.

**Palette.** Parchment `#efe3c4` and ink `#26242b` on chart-room night `#15181e`; brass `#c19a3d`; mahogany `#6b3a24`; chart blue `#3f6f8a` (sparingly); lamp amber `#e8a33d`; error red `#c4473a`; within-budget green `#5f8f5a`.

**On screen.** One worked sum at a time. Every scaled number carries its scale (*× 1,000*, *× 1,024*, *milliradians*). An error is always shown beside the true value. Integers are set in a mono face; the reckoning strip (R1) counts the operations whenever a cost is claimed.

---

## S0. Cold open (~1.1 min) *[pp. 341–342]*

**S0.1: No calculator aboard**
- *On screen:* title, *Good Enough to Steer By*; *+ fast · × fairly fast · ÷ slow · floating point, without an FPU: very slow*.

> Picture a ship's chart room, long before calculators: books of tables, dividers, a slide rule, a log book. Every answer is worked out by hand, so nobody works out more than the ship needs. A small processor is in the same position. It adds quickly, divides slowly, and without the right hardware, floating point is very slow. So the question isn't just how to calculate something. It's how well you need to know it.

*Animation, slide S0-1 · Lamplight on the chart table*
- A dark chart room. A gimballed lamp swings gently and its light picks out each instrument as it's named: the almanac, the dividers, the slide rule, the log book.
- The log book falls open on a ruled page, and the title is inked across it, one stroke at a time, as if by an unseen pen.

**S0.2: A good answer knows its limits**
- *On screen:* *the mass of an electron:* 12.12345124 kg (*accurate: no · precise: absurdly*) · 10⁻³⁰ kg (*roughly · no*) · 9.109 × 10⁻³¹ kg (*yes · yes*) · 9.1090000001 × 10⁻³¹ kg (*same · uselessly*) · (9.1092 ± 0.0002) × 10⁻³¹ kg (*best: it knows its limits*).

> Two words first. Accuracy is how right you are; precision is how many digits you write. Ask for the mass of an electron. Twelve point one two three four five one two four kilograms is very precise, and wildly wrong. Ten to the minus thirty kilograms is rough, but right enough to talk about. Nine point one zero nine times ten to the minus thirty-one is both, and the best answer adds how sure it is. Digits that mean nothing are noise. They cost memory and cycles, and buy nothing.

*Animation, slide S0-2 · Pencilled fixes* (Rough.js pencil)
- A long strip of chart paper with a logarithmic scale in kilograms and a small brass star at the true value. Each answer is pencilled on as a navigator's **fix**: a dot inside a circle whose size is the precision it claims.
- The first is a tiny, confident dot far off the strip's end. The second is a huge, loose circle that does contain the star. The third is small and on it. The fourth adds digits and the circle doesn't change. The last is drawn as a small circle with its error bars, neatly round the star, and the other four fade.

---

## S1. What things cost (~1.4 min) *[pp. 342–343]*

**S1.1: The price list**
- *On screen:* *+ −: fast · shift by a constant: fast · ×: between, nearer + (one instruction with + on a signal processor) · ÷: slow, often a library call · floating point, no FPU: slowest, a large library*. *Order from the source; the glass sizes are illustration.*

> Here's the price list. Adding, subtracting and shifting are fast. Multiplying sits in between, closer to adding; on a signal processor, a multiply and an add are one instruction. Dividing is slow. Many small processors have no divide instruction, so the slash in your code calls a library function. And floating point, without a floating-point unit, is slowest of all. One short line can hide a lot of work.

*Animation, slide S1-1 · Four sand glasses*
- A shelf of sand glasses in four sizes, each with a brass tag: *+ ≫*, *×*, *÷*, *float*. Each is turned over as it's named, and its sand runs; the float glass is so large its sand is still running as the slide ends.
- For the signal processor, the *×* and *+* glasses slide together and fuse into one. The reckoning strip (R1) appears at the right edge with the same four symbols at the head of its columns.

**S1.2: A division in a percent sign**
- *On screen:* `if ((i % 10) == 0)` → `if (!(i & 0x07))`; *every 10th: 0, 10 … 90, 10 prints* → *every 8th: 0, 8 … 96, 13 prints*.

> Here's a hidden division. To print progress every tenth time round a loop, you test the counter modulo ten. That percent sign is a division. Make the interval eight, a power of two, and the test becomes: are the lowest three bits all zero? That's one AND instruction. You print thirteen times in a hundred, instead of ten, and nobody minds.

*Animation, slide S1-2 · Eight bells*
- The percent sign lifts like a hatch, and under it a long division is being worked on a slate, slowly.
- It closes. Three small lamps on the bulkhead show the counter's lowest three bits, flickering as it counts. Each time all three go dark, the chart-room clock strikes **eight bells**. Thirteen strikes are tallied by the time it reaches 99.

**S1.3: Shift instead of multiply**
- *On screen:* `5 << 3 = 40` *(× 8)* · `45 >> 3 = 5` *(÷ 8, rounded down; 45 ÷ 8 = 5.625)* · `#define STEP 8` *the compiler can see the number*.

> Shift a number left by three places and you've multiplied it by eight. Shift right by three and you've divided by eight, rounding down: forty-five becomes five. So when you can choose a constant, choose a power of two. And let the compiler see it, as a hash-define or an enum, rather than a value it must fetch from memory at run time.

*Animation, slide S1-3 · Sliding columns*
- A ruled ledger page with columns headed 32, 16, 8, 4, 2, 1. The digits of 5, `101`, slide three columns to the left, zeros drop in behind them, and the columns read 40.
- Then 45, `101101`, slides three columns right, and its last three digits slip off the edge of the page into the gutter, leaving `101`: 5.

---

## S2. Averages (~3.0 min) *[pp. 343–350, Figures 12-1 to 12-3]*

**S2.1: Average the last five**
- *On screen:* the log column (R3), readings *(illustration)*; a window of five: 6 5 4 3 1 → **3.8**; next: 3.8 + 1⁄5 − 6⁄5 = **2.8**; `newAverage = lastAverage + newest/5 − oldest/5`; *cost: keep five readings, divide every step*.

> Now a real job: averaging a noisy signal. You want the average of the last five readings. You don't have to add all five each time. Take the last average, add a fifth of the newest reading, and take away a fifth of the oldest. Three point eight, plus a fifth of one, minus a fifth of six, is two point eight. That's a rolling average. It needs a buffer of the last five readings, and division at every step.

*Animation, slide S2-1 · The brass frame*
- The log column of readings runs down the page. A small brass frame, five rows tall, lies over it, with the average chalked on its edge.
- The frame slides down one row. A new reading enters at the bottom edge, gains a small *+ ⅕*, the one leaving at the top gains *− ⅕*, and the chalked 3.8 is rubbed out and rewritten as 2.8.

**S2.2: Five over four is one**
- *On screen:* 4 ÷ 4 = 1 · 5 ÷ 4 = 1 · 6 ÷ 4 = 1 · 7 ÷ 4 = 1; `avg += (newest − oldest) / 5`; graph: *true rolling average* against *this*: ends at **7** against **5.4**; *worst: 3.6 off*.

> But in integers, four over four is one, and so are five, six and seven over four. The fraction is thrown away. Now try to save a division: subtract the oldest reading from the newest, and divide the difference by five. Any change smaller than five vanishes. Over fifty readings, this average sticks, wanders, and ends at seven, when the truth is five point four. You saved a division, and got junk.

*Animation, slide S2-2 · Shavings* (D3 lines)
- The true rolling average is drawn in ink across a graph. The shortcut follows in red pencil, one step per reading.
- At each step, the part of the difference that the division throws away is shaved off as a curl of pencil shaving and drops onto the chart table. The pile grows, and the red line slides away from the ink one, until it ends at 7 with the ink at 5.4.

**S2.3: Keep the sum**
- *On screen:* `sum += newest − oldest` *(exact)* · `average = sum / 5` *only when asked* · *never a whole unit off, and it doesn't grow*; *divide big numbers by small ones; scale up first, and know your range*.

> The fix: divide big numbers by small ones, never by numbers of a similar size. Keep the sum, which is exact, and divide only when someone asks for the average. It's never a whole unit off, and the error doesn't build up. In general, scale up before you divide, and remember the scale. Just check that the bigger numbers still fit in their variables. That means knowing your input's range.

*Animation, slide S2-3 · The foot of the column*
- At the foot of the log column, the running total is written in ink. With each new reading, a pencilled *+* and *−* appear beside it and the total is re-inked: never divided.
- A small bell-pull on the bulkhead swings, someone is asking, and only then does a slip slide out from under the total with *÷ 5* on it. The tolerance vernier (R2) settles inside its band and stays there.

**S2.4: Only when asked**
- *On screen:* `struct { sum; count; }` *(sketch)* · *add; at the end: sum ÷ count, then clear*; block averages 3.0 · 3.8 · 3.4 · 4.4 · 2.2 · 5.2 …; *equal to the rolling average at each block's end*; *memory: two numbers, not five readings*.

> Step back and ask what the system needs. Does it need a fresh average at every step? If one every fifth step will do, use a block average. Add up the readings and count them, divide once at the end of the block, and start again. There's no buffer at all. At the end of each block, it gives exactly the rolling average's answer. In between, it just holds the last one.

*Animation, slide S2-4 · The traverse board* (D3 step line behind)
- A wooden **traverse board** hangs by the chart table, with a row of five peg holes. At each reading a peg goes into the next hole.
- At the fifth peg, the row's total is chalked on the board's slate and divided once, and all five pegs pop out together. Behind it, the block average's flat steps are drawn, each one touching the rolling average exactly where its block ends.

**S2.5: One number to carry**
- *On screen:* `average = (4 × average + reading) / 5`; 4 × 3.31 + 5 = 18.24 → **3.65**; *each old reading's weight shrinks by a fifth every step*; *in integers: falls whenever the reading is lower, rises only if it's 5 higher → about 2, where the real level is about 3.9*.

> Cheaper still: keep only the last average. Each step, take four parts old average and one part new reading, and divide by five. Old readings fade a little at each step, so this is called an exponential average. It lags, but it's close. One warning. In integers, it drops whenever a reading is lower, but climbs only when one is at least five higher. On these readings it settles near two, when the real level is nearly four.

*Animation, slide S2-5 · The brass pin*
- A single brass pin stands on a horizontal scale. Each new reading is pencilled on the scale, and the pin slides a fifth of the way towards it. Older pencil marks grow fainter, a fifth at a time.
- The scale gains coarse notches, and now the pin can only rest in a notch. It drops a notch at the slightest low reading, and climbs only for a big one, until it sits low, near 2, well under a faint line at 3.9.

**S2.6: The middle one**
- *On screen:* 4 3 1 1 10 → sorted 1 1 3 4 10 → **median 3** *(mean 3.8)*; *keep it small: 3 or 5 points*; *sorting five: up to 10 comparisons*.

> If your converter glitches now and then, say from radio interference, use the median. Sort the last few readings, and take the middle one. Four, three, one, one and ten: the glitch pulls the mean up to three point eight, but the median is three, and the ten is simply ignored. Sorting costs far more than adding, and it needs every reading kept. So keep a median filter small: three or five points.

*Animation, slide S2-6 · Weights in the rack* (Matter.js)
- Five lead chart weights, each stamped with a reading, drop into a sloping wooden rack and settle by size, the heaviest, 10, rolling to the bottom end. *(The physics is for look; the order is computed.)*
- A brass hook lowers and lifts the middle weight, 3. The 10 stays at the bottom of the rack, untouched.

---

## S3. Use a recipe that's already been checked (~2.0 min) *[pp. 350–352]*

**S3.1: Spread, without the square root**
- *On screen:* readings 1 2 3 4 5 *(for example)*; mean 3; squared distances 4 1 0 1 4 → 10 → ÷ 5 = **2** = *variance*; *standard deviation = √variance: skip the √*; *two passes: one for the mean, one for the spread*.

> Next, how much the readings vary. The standard deviation ends in a square root, so don't take it. Without the root it's the variance, and it says the same thing: bigger means noisier. For one to five, the mean is three, the squared distances add up to ten, and the variance is two. But this recipe reads the data twice, once for the mean and once for the spread, so every reading must be kept.

*Animation, slide S3-1 · Two passes of the ribbon*
- The formula is chalked on a slate; an India rubber crosses the square-root sign out and the crumbs are brushed away.
- In the log column, a silk ribbon bookmark runs down the five readings and leaves *mean 3* at the bottom, then climbs back to the top and runs down again, leaving a square beside each row. The kept column is lit the whole time.

**S3.2: Pause: which reading overflows?**
- *On screen:* *one pass: Σx and Σx²: 55 ÷ 5 − 3² = 2*; *8-bit readings, worst case 127: 127² = 16,129*; *Σx² in an unsigned 16-bit variable: up to 65,535*; the ring.

> There's a one-pass version: keep a running sum, and a running sum of squares. Fifty-five over five, minus three squared, is two again. But squares grow fast. Say the readings are eight bits, as large as a hundred and twenty-seven, and the sum of squares lives in an unsigned sixteen-bit variable. Which reading makes it overflow? <gap 4>

*Animation, slide S3-2 · An empty drawer*
- A shallow chart drawer, labelled *16 bits · 65,535*, with one block in it marked *16,129*. Then it's still.

**S3.3: Answer: the fifth**
- *On screen:* 4 × 16,129 = 64,516 ✓ · 5 × 16,129 = **80,645** ✗ *(17 bits)*; *16-bit readings: the fifth overflows 32 bits → a 64-bit sum*.

> The fifth. Four make sixty-four thousand, five hundred and sixteen, which just fits. Five make eighty thousand, six hundred and forty-five, which needs seventeen bits. With sixteen-bit readings, a thirty-two-bit sum fails the same way, so you'd need sixty-four bits, and big variables cost cycles too. The two-pass recipe avoids this, because it subtracts the mean before squaring.

*Animation, slide S3-3 · The lid lifts*
- Blocks drop into the drawer one at a time. The fourth lies flush with the top. The fifth pushes the drawer's lid up on its hinges, and a counter beside it rolls past 65,535 to 80,645 in red.
- A drawer twice as deep, labelled *32 bits*, slides in beneath and takes all five easily.

**S3.4: Somebody has already done this**
- *On screen:* *one pass, small numbers:* `mean += Δ / n` · `M2 += Δ × (x − mean)` *(sketch)*; *real numbers: mean 3, variance 2* · *integers: mean stuck at 1 (Δ / n rounds away), M2 0, 1, 5, 14, 30 → variance 6*; *look up: running (online) variance*.

> There's a cleverer one-pass method that keeps a running mean and adds up squared distances as it goes, so the numbers stay small. You'd be unlikely to invent it, and you needn't: it's in the standard references. Read its warnings too. It divides every step, and in integers each small change to the mean rounds away. On one to five, the mean sticks at one, and the variance comes out six, not two. A well-known method comes with its failures already found.

*Animation, slide S3-4 · A page from the shelf*
- A bound volume of reference tables slides out of the chart-room shelf and opens. `paper` gives the page its age: the method is set in old type, with a printed warning in the margin. *(Meaning: somebody else's page, already worked through.)*
- A red pencil works the integer run in the other margin, line by line: the mean column reads 1, 1, 1, 1, 1, and the last line, *variance 6*, gets a hard circle beside the printed *2*.

---

## S4. Shape the sum (~4.6 min) *[pp. 352–361, Figures 12-4 and 12-5, Table 12-1]*

**S4.1: Factor it**
- *On screen:* `y = A·x + B·x + C·x` *(3 ×, 2 +)* → `y = (A + B + C)·x` *(1 ×, 2 +)*; *for example A, B, C = 2, 3, 4; x = 5: 10 + 15 + 20 = 9 × 5 = 45*.

> Sometimes there's no recipe, and you shape the sum yourself. Start with factoring. Ay times ex, plus bee times ex, plus see times ex, is three multiplications and two additions. Add the constants first and multiply once. If the constants never change, add them before the program even runs.

*Animation, slide S4-1 · Three rods, one stretch*
- Three short brass rods, 2, 3 and 4 long, are each stretched five times longer, one after the other, and laid end to end on the chart's scale: 10, 15, 20, reaching 45. The reckoning strip ticks three ×.
- They spring back, lie end to end first as one rod of 9, and that is stretched once, to the same 45. The strip shows one ×.

**S4.2: Inside out**
- *On screen:* `A·x³ + B·x² + C·x` *(6 ×, 2 +)* → `((A·x + B)·x + C)·x` *(3 ×, 2 +)*; *for example 2, 3, 4 at x = 5: 250 + 75 + 20 = 345 = ((10 + 3) × 5 + 4) × 5*; *Horner's scheme*.

> Now a polynomial: ay ex cubed, plus bee ex squared, plus see ex. Written out, that's six multiplications. Turn it inside out. Ay times ex, plus bee. Times ex, plus see. Times ex. Three multiplications, and the same answer. With two, three and four, at ex equals five, both give three hundred and forty-five. This is called Horner's scheme. How you arrange a formula can halve its cost.

*Animation, slide S4-2 · Gimbal rings* (three.js)
- A brass **gimbal**, like the one a compass hangs in: three nested rings. The innermost carries *A·x + B = 13*.
- Each ring in turn swings a quarter turn on its pivots as its step happens: *× 5, + 4 → 69*, then *× 5 → 345*. The camera orbits once around the gimbal as the last ring settles. Beside it, six separate small dials for the written-out form each tick once; the reckoning strip reads 6 × against 3 ×.

**S4.3: A sine from multiplies and adds**
- *On screen:* sin x ≈ x − x³⁄3! + x⁵⁄5! − x⁷⁄7! *(radians: π = 180°)*; `x·(1 − x²·(1/6 − x²·(1/120 − x²/5040)))`; *at x = 1: 0.841468 (sine: 0.841471)*.

> Polynomials can stand in for harder functions. A Taylor series writes a function as an endless sum of terms, and you keep only as many as you need. For sine, in radians: ex, minus ex cubed over three factorial, plus ex to the fifth over five factorial, minus ex to the seventh over seven factorial. Inside out, that's only multiplies and adds. At ex equals one, four terms give point eight four one four six eight. The true sine is point eight four one four seven one.

*Animation, slide S4-3 · Batten and ducks* (D3 curves)
- A draughtsman's flexible **batten** lies on the chart over a faint printed sine wave. With the first term it lies dead straight, the line y = x.
- Each new term places one more lead **duck** against the batten, and it bends closer to the printed curve: down, then back, then down, until over the left half it covers the print exactly.

**S4.4: How many terms?**
- *On screen:* *worst error:* within ± a quarter turn (π⁄2): *1 term 0.57 · 2 terms 0.075 · 3 terms 0.0045 · 4 terms 0.00016*; within ± π: *4 terms 0.075 · 5 terms 0.0069*; within ± 0.2π: *x alone ≤ 6.9% · 2 terms ≤ 0.14%*.

> How many terms depends on your range, and on the error you can live with. Close to zero, the sine of ex is nearly ex. Within a fifth of pi either side, that's never more than seven percent off, and two terms are within a seventh of one percent. Out to a quarter turn, four terms are good to under two parts in ten thousand. Out to a half turn, the same four are off by seven hundredths at the edges.

*Animation, slide S4-4 · A chart of safe water* (`liquidContours`; field from `check/values.json`)
- The error of each number of terms across the input range is drawn as a sounding chart: input along the bottom, terms up the side, and `liquidContours` turns the error into flowing contour bands, deep and calm near zero, shoaling towards the edges.
- A pencilled bracket marks ± 0.2π along the bottom. The contour for one percent, the edge of safe water, is shaded green; inside the bracket, the two-term row lies entirely within it, and the one-term row inside the ten percent contour.

**S4.5: Pause: divide by six with a shift**
- *On screen:* `x / 6` → `(x × M) >> S`; *1⁄6 = 0.16667*; *M = 3, S = 4: 3⁄16 = 0.1875, 12.5% too big*; *smallest S, and its M, within 1%?*; the ring.

> The series has divisions in it, but by constants, and that lets you cheat. To divide by six, multiply by some number, then shift right. Multiply by three and shift by four, and you've multiplied by three sixteenths, twelve and a half percent too much. What's the smallest shift, with its multiplier, that gets within one percent? <gap 4>

*Animation, slide S4-5 · An empty pan*
- A brass balance with a weight marked *1⁄6* in the left pan and *3⁄16* in the right, the beam tipped. Then it's still.

**S4.6: Answer: forty-three, shifted by eight**
- *On screen:* 3⁄16 12.50% · 5⁄32 6.25% · 11⁄64 3.13% · 21⁄128 1.56% · **43⁄256 0.78%** · 85⁄512 0.39% · 171⁄1,024 0.20% · 341⁄2,048 0.10% · 683⁄4,096 0.05%; *each extra bit halves the error*; 245 × 171 = 41,895 ≫ 10 = **40** *(245 ÷ 6 = 40.83)*; *exact only up to 514*.

> Shift by eight, and multiply by forty-three: under eight tenths of a percent too much. Each extra bit of shift halves the error. With a hundred and seventy-one and a shift of ten, two hundred and forty-five becomes forty, just as dividing does. But from five hundred and fifteen up, it's sometimes one too many, so test it across your range. When the divisor is a constant, your compiler may do this for you, exactly.

*Animation, slide S4-6 · The beam comes level* (Matter.js hinge; the angle is set from the computed error)
- The right pan's weight is swapped row by row as the table fills: 5⁄32, 11⁄64, 21⁄128. Each swap, the beam's tilt halves.
- At 43⁄256 the pointer passes inside a green *1%* mark on the scale plate, and the row lights. By 171⁄1,024 the beam is all but level.

**S4.7: Scale the input**
- *On screen:* *input −π … π, as integers: −3 … 3, 7 values · output: −1, 0, 1* → *× 1,024: input −3,217 … 3,217 (6,435 values) · output −1,024 … 1,024 (2,049)*.

> A bigger problem. Sine takes a number between minus pi and pi, and returns one between minus one and one. As plain integers, that's seven possible inputs and three possible answers. So scale up. Multiply the input by one thousand and twenty-four, and it runs to plus or minus three thousand, two hundred and seventeen. The answer comes back a thousand and twenty-four times too big, and you remember that.

*Animation, slide S4-7 · Opening up the range* (`levels`)
- A sine curve engraved on a brass plate is barely visible, all of it squeezed into a few dull, nearly equal tones: three answer levels.
- `levels` pulls the black point down and the white point up. The engraving leaps out across the full range from dark to bright, and the curve is smooth, with 2,049 levels.

**S4.8: Scale once, and only once**
- *On screen:* `xSq = (x * x) >> 10;` *(÷ 1,024)*; *constants:* 1,024⁄3! = 170.67 → **171** · 1,024⁄5! = 8.53 → **8** · 7! = 5,040 *(still a division, by a constant)*; *at x = 1,608 (π⁄2): 1,608 × 1,608 = 2,585,664 ≫ 10 = 2,525 → sine **1,019** (should be 1,024)*.

> The catch: multiply ex by ex, and the scale is squared too. So after every product of two scaled numbers, shift right by ten to put one scale back. The constants are scaled as well. One over three factorial becomes a hundred and seventy-one. One over five factorial is eight point five three, rounded to eight. Seven factorial stays a division, by a constant. At a quarter turn this gives one thousand and nineteen. It should be one thousand and twenty-four.

*Animation, slide S4-8 · Swelling* (`barrelDistortion`)
- The scaled sine and its grid are drawn on the chart. As *x × x* is formed without the shift, `barrelDistortion` swells the drawing outward until it bulges past the chart's edges. *(Meaning: the scale, squared.)*
- A brass pin marked *≫ 10* drops into the corner and the chart snaps flat again, curve and grid true.

**S4.9: Find the biggest error**
- *On screen:* *at π (x = 3,216): wanted 0, got **−255** (× 1,024): a quarter off*; *where from:* the series, cut at 4 terms: −0.075 · 171 for 170.67: −0.010 · **8 for 8.53: −0.159** · rounding in the shifts: −0.006; *scale by 4,096 (683 and 34): worst error 0.25 → **0.09***.

> Near a half turn it's worse: two hundred and fifty-five below zero, a quarter off. Where from? Measure it. The series, cut at four terms, is off by seven hundredths. Most of the rest is one constant: eight, where one over five factorial wanted eight point five three. That alone costs sixteen hundredths. Scale by four thousand and ninety-six instead, and the worst error falls under a tenth. Spend your time on the biggest error first.

*Animation, slide S4-9 · Three blots*
- A sheet of blotting paper with three ink blots, their areas in proportion to the three sources, and a speck for the rounding. The biggest, *8 for 8.53*, is ringed in pencil.
- The blotter is turned over to a fresh side for the scale of 4,096. The big blot comes back as a dot, and the series blot is now the largest.

---

## S5. Look it up (~3.4 min) *[pp. 361–369, Figures 12-6 to 12-9]*

**S5.1: The almanac**
- *On screen:* `sinLookup[17]`: *input in milliradians, output × 1,000*; *x = −3,200 … 3,200, every 400*; *the row number is the input*; `index = (x + 3200) / 400` ← *a division*.

> The fastest trick of all: don't calculate, look it up. A navigator carried an almanac of answers worked out ashore. A lookup table trades code space for speed. Here, sine is stored, times a thousand, for seventeen inputs four hundred milliradians apart. The row's position is the input, so only the answers are stored. But to find the row, you subtract the start and divide by four hundred. A division, again.

*Animation, slide S5-1 · Seventeen tones* (`lut`)
- A smooth brass-to-ink gradient runs across the chart, its brightness following the sine. `lut` passes it through a seventeen-entry colour table, and it breaks into seventeen flat bands. *(Meaning: an answer read from a table, in steps.)*
- Beside it, the almanac page has seventeen ruled lines, each inked in its band's tone, with its number. A brass pointer, set at one input, lands on a band and on the matching line together.

**S5.2: Make the step a power of two**
- *On screen:* *step 512, 13 rows* · `index = (x + 3145) >> 9`; *x = 1,200: 1,200 + 3,145 = 4,345 = `1000 | 011111001` → row 8 → **813** (true: 932)*.

> So choose a step that's a power of two. With a step of five hundred and twelve, thirteen rows cover the range, and finding the row is a subtraction and a shift by nine. Take an input of one thousand two hundred. Add three thousand, one hundred and forty-five, and drop the lowest nine bits. That leaves eight, and row eight says eight hundred and thirteen. The true answer is nine hundred and thirty-two.

*Animation, slide S5-2 · The perforated strip*
- 4,345 is written in binary on a strip of paper with a perforation nine places from the right. The strip is torn at the perforation, and the nine low bits flutter away.
- What remains, `1000`, turns into 8 and slides across to point at row 8 of the almanac, which reads 813.

**S5.3: Centre the steps**
- *On screen:* *each row covers 512 inputs; read at the left end: worst error 497 (× 1,000)* → `index = (x + 3145 + 256) >> 9`: *worst error 254*.

> Each row covers five hundred and twelve inputs, and its answer is the sine at the left end of that span. So most of the time you're reading an answer from a little way behind. Shift the indexing by half a step, so that each answer sits in the middle of its span. The table doesn't change, only one constant. The worst error halves, from about a half to about a quarter. Nearly every good lookup table does this.

*Animation, slide S5-3 · Sliding the stair* (D3 step line)
- The table's answers are drawn as a staircase of brass treads over the true sine curve. Red slivers mark the gaps, wide on the rising side of each tread.
- The whole staircase slides half a tread to the left. Each tread now straddles the curve, the red slivers shrink to half, and the tolerance vernier's needle (R2) halves with them.

**S5.4: Pause: an input of two pi**
- *On screen:* `index = (x + 3401) >> 9`; *rows 0 to 12*; *input: 2π = 6,283 milliradians*; the ring.

> The table covers minus pi to pi. Now an input of two pi arrives: six thousand, two hundred and eighty-three milliradians. Add three thousand, four hundred and one, and shift right by nine. Which row do you read? <gap 4>

*Animation, slide S5-4 · Thirteen tabs*
- The almanac stands edge-on with thirteen thumb tabs, 0 to 12, and a brass cursor on a rail beneath them. A slip reading *6,283* hangs over the rail. Then it's still.

**S5.5: Answer: row eighteen**
- *On screen:* 6,283 + 3,401 = 9,684 ≫ 9 = **18**; *rows 0 to 12: six past the last*; *a series takes any input; a table only covers its range: check the input first*.

> Row eighteen, in a table of thirteen. C will happily read whatever lies six rows past the end, and give you a confident, meaningless answer, or crash. A series takes any input. A table covers only the range you built it for. So check the input first: clamp it, or bring the angle back into range.

*Animation, slide S5-5 · Off the end of the rail*
- The cursor runs along the rail past tab 12, off the end, and on along the shelf to the next book, the ship's stores list, where it stops on a line reading *18 casks*.
- It slides back. A brass end-stop is screwed onto the rail after tab 12, and the cursor runs again and stops against it.

**S5.6: Draw a straight line**
- *On screen:* `y = y0 + (x − x0)(y1 − y0) / (x1 − x0)`; *x = 1,200, between (951, 813) and (1,463, 994): 813 + (249 × 181) ≫ 9 = 813 + 88 = **901** (true 932; table alone 813)*; *÷ 512 is ≫ 9*; *worst error over the range: 254 → **32***.

> When steps aren't good enough, draw a straight line between neighbouring rows, and read off the point. That's linear interpolation. At one thousand two hundred, the line between the rows for nine fifty-one and fourteen sixty-three gives nine hundred and one. The truth is nine thirty-two; the table alone said eight thirteen. With a power-of-two step, the division is a shift. Over the whole range, the worst error falls from two hundred and fifty-four to thirty-two.

*Animation, slide S5-6 · The parallel rule*
- Two pencil points mark the table's rows at 951 and 1,463. A **parallel rule** is laid across them.
- A pencil runs along its edge to x = 1,200 and ticks off 901. Just above, the true curve passes at 932, and the old step, far below at 813, fades.

**S5.7: Put the points where it bends**
- *On screen:* *explicit table: store x and y (12 rows: 48 bytes, against 26)*; *search for the row*; *12 points placed for equal error (made for this video): worst **23** · the same 12 evenly spaced: worst 41*; *calibration tables: temperature → offset*.

> Sine is nearly straight in the middle and curved near its peaks. So put the points where it bends, with long gaps where it's straight. Now each row stores its input as well as its answer, and you search for the right row. Twelve points placed like this give a worst error of twenty-three; the same twelve, evenly spaced, give forty-one. Calibration tables work this way, with points from measurements, not a formula.

*Animation, slide S5-7 · Pins and thread*
- Chart pins are pushed into the printed curve, close together at the peaks and troughs, with one long empty stretch across the middle. A thread is stretched from pin to pin.
- Where the thread leaves the curve, the gap is shaded. Then the pins jump to even spacing, the thread re-strings itself, and the shaded gaps at the peaks grow.

---

## S6. Fake the fractions (~3.7 min) *[pp. 369–379, Figure 12-10, Table 12-2]*

**S6.1: One addition, one library**
- *On screen:* *a sensor's temperature correction:* `y = A·x² + B·x + C`, *x a 10-bit reading (0 … 1,023), A, B, C from calibration, for example 0.001, 0.2, 3: y(1,023) = **1,254.1***; *one float addition, no FPU: +532 bytes of code (one measurement, optimised for size)*; *printf can bring it in too*.

> Sometimes no table is good enough, and you need the formula. A sensor's temperature correction might be ay ex squared, plus bee ex, plus see: ex is a ten-bit reading, and the constants are fractions from factory calibration. Without a floating-point unit, each floating-point operation is a library call. In one measurement, a single addition added five hundred and thirty-two bytes of code. Even printf can drag it in. So fake it.

*Animation, slide S6-1 · The chest behind the plus sign*
- The correction is chalked on a slate. A cord runs from its plus sign to the doorway, and a heavy iron-bound sea chest is dragged in across the floor, its lid stencilled *floating-point library*.
- It comes to rest beside the small slate, dwarfing it, and a tape measure along its side reads *532 bytes*.

**S6.2: A number and a shift**
- *On screen:* `value = num / 2^shift`; {1, 2} = ¼ · {1, −2} = 4 · 10,000,000,001 → **{1,250,000,000, −3}** = 10,000,000,000 *(off by 1 in 10 billion)*; *binary scaling*.

> Before decimals there were fractions: a quarter is one over four. Keep a whole-number numerator, and make the denominator a power of two, stored as a shift. One with a shift of two is a quarter; one with a shift of minus two is four. Big numbers fit too: ten billion and one, divided by eight, fits in thirty-two bits with a shift of minus three, losing one part in ten billion. This is called binary scaling.

*Animation, slide S6-2 · Halve and double*
- The dividers are opened to a span marked *1* on the chart's scale. They halve it, then halve it again, landing on ¼, while a small dial reads *shift 2*.
- They open back to 1 and double it twice, to 4, and the dial reads *shift −2*.

**S6.3: How many bits for 12.345?**
- *On screen:* *shift 0: 12 (error 0.345, 4 bits) · 1: 12.5 (0.155, 5) · 3: 99⁄8 = 12.375 (0.030, 7) · 5: 12.34375 (0.00125, 9) · 10: 12.3447 (0.00027, 14) · 20: (2.7 × 10⁻⁷, 24) · 27: (1.2 × 10⁻⁹, 31)*.

> How precise is that? Take twelve point three four five. With no shift it's twelve, off by a third. Shift by three, and it's ninety-nine eighths, off by three hundredths, in seven bits. Shift by ten: off by three ten-thousandths, in fourteen bits. Shift by twenty-seven: off by about a billionth, but the numerator needs thirty-one bits. So ask two questions: how much error can you tolerate, and how large can your numbers grow?

*Animation, slide S6-3 · The finer grid* (`gridlines`)
- `gridlines` rules the page, and a brass dot sits at 12.345. It snaps to the nearest line, and the gap is measured and written beside it. *(Meaning: a fixed-point number sits on a grid line.)*
- With each step of shift, the grid splits so that every space halves, the dot snaps to a closer line, and a bit counter at the side grows: 4, 5, 7, 9, 14, 24, 31.

**S6.4: Pause: add two**
- *On screen:* *8-bit numerator: −127 … 127*; *a = {99, 3} = 12.375* · *b = {111, 5} = 3.46875*; *match the shifts, add, then make it fit*; the ring.

> Try adding two of these. Use an eight-bit numerator, so it can hold up to a hundred and twenty-seven. The first number is ninety-nine, with a shift of three. The second is a hundred and eleven, with a shift of five. Make the shifts match, add the numerators, and make the result fit. What do you get? <gap 4>

*Animation, slide S6-4 · A narrow pigeonhole*
- A chart pigeonhole marked *8 bits · 127 wide*, and two slips beside it: *{99, 3}* and *{111, 5}*. Then it's still.

**S6.5: Answer: 126, shift 3**
- *On screen:* 99 ≪ 2 = 396 *(shift 5)*; 396 + 111 = **507**: too big; 507 ≫ 1 = 253 *(shift 4)*; 253 ≫ 1 = **126** *(shift 3)*; {126, 3} = **15.75**; *aimed for 12.345 + 3.456 = 15.801*.

> A hundred and twenty-six, with a shift of three: fifteen point seven five. Shift the first numerator left by two, so both have a shift of five. Three hundred and ninety-six plus a hundred and eleven is five hundred and seven, too big for eight bits. So halve it and take one off the shift, twice. The numbers stood for twelve point three four five and three point four five six: fifteen point eight zero one. Eight bits can't get closer.

*Animation, slide S6-5 · Folded to fit*
- A chart 507 units wide is laid in front of the 127-wide pigeonhole, far too wide. It's folded in half, *253, shift 4*, still too wide, and folded again, *126, shift 3*.
- It slides into the pigeonhole with a sliver to spare, and its label reads 15.75.

**S6.6: Multiply: add the shifts**
- *On screen:* 12.345 = {1,656,917,852, 27} · 0.5 = {128, 8}; *numerators in a 64-bit temporary: 212,085,485,056; shifts: 27 + 8 = 35*; *halve 7 times to fit 32 bits* → {1,656,917,852, 28} = **6.1725**; *division: divide the numerators, subtract the shifts*.

> Multiplying is simpler. Multiply the numerators in a temporary twice as wide, and add the shifts. A shift is a logarithm, and adding logarithms multiplies, just as a slide rule does. Twelve point three four five times one half: the numerators make about two hundred and twelve billion, with a shift of thirty-five. Halve it seven times to fit thirty-two bits: six point one seven two five. Division runs backwards: divide the numerators, subtract the shifts.

*Animation, slide S6-6 · The slide rule* (three.js)
- A boxwood-and-brass slide rule turns once in the lamplight. Its slide moves so that 8 on the slide sits against 27 on the stock, and the cursor reads 35: the shifts add as lengths.
- The numerators' product appears above it, and seven soft clicks walk the cursor back to 28 while the product is halved each time.

**S6.7: Know every range, then use a library**
- *On screen:* *shift 20:* A = 1,049 · B = 209,715 · C = 3,145,728; *at x = 1,023:* A·x² = 1,097,808,921; *total 1,315,493,094 < 2,147,483,647* → ≫ 20 = **1,254** *(floating point: 1,254.1)*; *shift 21: A·x² = 2,194,571,313: overflow*; *look for: fixed point, "Q numbers"*.

> Back to the sensor. Scale the three constants by two to the twentieth, and at the largest reading every product still fits in thirty-two bits. The answer is twelve fifty-four, against twelve fifty-four point one in floating point. Ask for one more bit, and the first product overflows. That's the job: know the range of every value at every step. And don't write the library yourself. Look for fixed point, or Q numbers, in your tools.

*Animation, slide S6-7 · The glass column*
- The chart-room barometer's glass column stands with a brass mark near its top, *2,147,483,647*. Each product pours into it and the column rises, stopping just under the mark.
- The shift is turned up to 21. The first product alone sends the column past the mark, and the brass needle swings to *Stormy*, in red.

---

## S7. Close (~1.6 min) *[pp. 379–381]*

**S7.1: Somebody else's black box**
- *On screen:* *collect data → choose features → design → train → **infer** (on the device)*; *test your version against the original, again after every retraining*; *a traditional algorithm may do the job with less*.

> Machine learning is reaching small devices too. It runs in stages: collect data, choose features, design, train, and finally use the model on new data. The device usually does only that last part, inference, with a model trained elsewhere by a team used to far bigger machines. Your job is to make it fit, and to test its output against the original, every time it's retrained. And a traditional algorithm may do the job with less.

*Animation, slide S7-1 · Same knock, three settlings* (Rapier soft bodies, gallery P05 Jelly)
- Three brass-coloured soft blocks stand on the chart table, tagged *original* (shipped in, trained elsewhere), *your port* and *your port, squeezed to 8 bits*. One identical weight drops on each. The first two give and settle in the same way, to the same mark; the third wobbles longer and settles a notch off. *(Softness values are chosen for look; which block misses is the point, not a measurement.)*
- A test card beside them fills: two ticks and one red row. A tag reading *retrained* is hung on the original, the card clears, and the drop runs again: every port has to be tested afresh.

**S7.2: Look up the answer**
- *On screen:* 1 + 2 + … + 100: *100 additions* → 100 × 101 ⁄ 2 = **5,050** *(1 ×, 1 +, 1 ≫)*; *1 + 100, 2 + 99 … 50 pairs of 101*; *a 16-bit N needs a 32-bit answer: 65,535 → 2,147,450,880*; *use your chip maker's maths and signal-processing libraries*.

> Before you optimise, look for the answer. Adding one to a hundred takes a hundred additions. Pair them from the ends instead: one and a hundred, two and ninety-nine, fifty pairs of a hundred and one. That's en times en plus one, over two: one multiply, one add, one shift. Five thousand and fifty. Mind the size: a sixteen-bit count needs a thirty-two-bit answer. And chip makers ship maths libraries for this kind of work. Use them.

*Animation, slide S7-2 · Pairing by hand* (plain Rough.js arcs)
- A pencilled row of a hundred ticks across a scrap of paper. Hand-drawn arcs pair the outermost two, then the next two in, then all fifty at once, each arc labelled *101*.
- The reckoning strip, which had been filling with a hundred *+* marks, is struck through and rewritten: one ×, one +, one ≫.

**S7.3: Good enough to steer by**
- *On screen:* *Know your range. · Know your error budget. · Add and shift; divide last. · Shape the formula. · Look it up. · Fake the fractions. · Use the library.*

> So before you write a line of maths, find the range of your inputs, and the error you can afford. Spend precision only where it's needed. Add and shift; divide last, or not at all. Rearrange the formula, cut the series short, read answers from a table, and carry fractions as whole numbers with an agreed scale. Check the error each shortcut adds. A navigator never knew the ship's position to the inch. Only well enough to steer by.

*Animation, slide S7-3 · The watch ends* (callback to S0-1)
- The seven lines are written into the log book one at a time, each as it's said, and the tolerance vernier (R2) settles inside its green band.
- The log book closes, the title on its spine, and the lamp of S0-1 is turned down.

---

## Appendix A: Corrections and checks

`check/check.py` (188 checks) recomputes everything below. Page numbers are the printed ones.

1. **Equation 12-2 and both code versions of the sine series have sign errors (pp. 353, 355).** Line two writes "x = Ax³ + Bx⁵ − Cx⁷" for x − Ax³ + Bx⁵ − Cx⁷. The nested forms, `x(1 − x²(A + x²(B − Cx²)))` and the step-by-step `tmp` version ending `x*(1 - tmp)`, expand to the wrong signs (at x = 1 they give 0.825 and 1.159). The correct nesting is `x(1 − x²(A − x²(B − Cx²)))`, or `x*(1 + tmp)` for the step-by-step code. S4.3 shows the correct form.
2. **The scaled sine code (p. 358) has the same sign error:** `sinX = x - ((x*tmp)>>10)` gives 2,197 at π⁄2. With `+` it gives 1,019. S4.8 and S4.9 use the corrected code; Figure 12-5 can't be reproduced from the printed code, so its curve isn't used. In this model the largest error is −0.25 at π, mostly from rounding 1,024⁄120 to 8.
3. **The four-term series error (p. 353).** "Between π and −π … 0.000003" is wrong: the worst error over ±π is 0.075, at the ends (Figure 12-4 shows it). 0.0000027 is the worst over ±1 radian. S4.4 gives both ranges.
4. **Horner's scheme (p. 353):** Ax³ + Bx² + Cx written out is six multiplications, not nine.
5. **The 17-row sine table (p. 361):** its range is ±1,000π milliradians, not "±π⁄1,000"; its first entry, for −3,200, should be **+58**, not −58; the other entries are rounded down rather than to nearest. Not shown on screen except as the table's description in S5.1.
6. **The centred table (p. 364):** the row labelled "x @ 493" is for 439 (its value, 425, is the sine of 0.439); `BASE_SIN_LOOKUP` uses −3,124 where everything else uses −3,145; the ranges overlap by one at several rows. S5.3 uses −3,145 throughout.
7. **2π falls in row 18, not 19 (p. 364),** with any of the bases used.
8. **The explicit table (p. 369) is less accurate, not more.** With interpolation, the 13-row equal-step table's worst error is 32; the printed 12-row explicit table's is 88, because its longest gap (−1,097 to 951) spans the curved shoulders at ±0.6 rad. S5.7 keeps the idea and uses a 12-point table placed for equal error (worst 23), computed in `check.py` and labelled *made for this video*. Also, `sizeof(sinLookup)` is the table's size in bytes (48), not its 12 entries, and the call `interpolate(x, p0, p1)` doesn't match `Interpolate(p0, p1, x)`.
9. **Divide by a constant (pp. 357–358):** Table 12-1's percentages are truncated (1.5 for 1.56, 0.19 for 0.195, 0.09 for 0.098, 0.04 for 0.049); S4.6 rounds them. The text doesn't say the shortcut is inexact: 171⁄1,024 matches x⁄6 only up to 514, and 43⁄256 only up to 130 (it gives 41 for 245). For negative inputs, an arithmetic shift rounds down while C's division rounds towards zero (−245 → −41 against −40). An exact multiplier exists (43,691 ≫ 18 for all 16-bit inputs), which is what compilers generate; S4.6 says so in one sentence.
10. **Integer division "like floor()" (p. 348)** holds only for non-negative numbers. C truncates towards zero. Figure 12-3's shortcut line, which drifts to −12, matches floor division, not C. In C, the same shortcut sticks and ends at 7 against 5.4 (worst error 3.6); S2.2 shows the C behaviour.
11. **"Any constant greater than the number of samples" (p. 350)** reduces the shortcut's drift but doesn't remove it: with 8, the worst error on these 50 readings is 0.475, and on 100,000 random readings it passes 5. A multiple of the window length is exact, which is the same as keeping the sum (S2.3).
12. **The "cumulative average" (p. 345)** with a fixed `numSamples` is an exponential average: Figure 12-2's dashed line is exactly (4 × old + new) ⁄ 5. A true cumulative average flattens towards the overall mean (3.94). S2.5 calls it an exponential average. In integers it sinks (it averages about 2 here), which the source doesn't mention.
13. **Variance (pp. 350–352):** the one-pass `GetVariance` divides by N − 1 (2.5 for 1 to 5) while Equation 12-1, the two-pass code and the third method divide by N (2). The video uses N. The claim that the third method's M2 "only needs double the size of your sample" is wrong: M2 is N times the variance and grows with N. "Almost 15 bits" for 32,258 is exactly 15 bits.
14. **Fake-float addition (p. 376):** the comment "15.84375, close to ideal of 15.831" mixes two things. 15.84375 is the sum before shrinking, the result is 15.75, and the ideal, 12.345 + 3.456, is 15.801.
15. **Fake-float multiplication (p. 378):** the loop halves **seven** times, not eight (212,085,485,056 ≫ 7 fits; the stated result, shift 28 = 35 − 7, agrees). `results.num` should be `result.num`.
16. **Figure 12-10's legend:** the middle curve is drawn for A = +0.0005 (627 at 1,023); the legend says −0.0005, which would give −419.
17. **The sum from 1 to N (p. 381)** is later written "(N × N – 1) ⁄ 2"; it's N × (N + 1) ⁄ 2.
18. **`#define` against `const` (p. 342)** depends on the compiler; most fold a `const` they can see. S1.3 says "let the compiler see it", not "never use const".
19. **Quoted, not recomputed:** the 532 bytes for one floating-point addition (p. 372) is the source's own measurement; S6.1 labels it *one measurement*.
20. **Invented for the video, tagged on screen:** the readings' meaning in S2 (the values themselves are the source's), A, B, C = 2, 3, 4 and x = 5 in S4.1–S4.2, the inputs 1 to 5 in S3, the equal-error table in S5.7, the shift-20 constants in S6.7.

## Appendix B: Spoken forms (ElevenLabs)

| Written (captions) | Narration spelling |
|---|---|
| x, A, B, C, N (as variables) | "ex", "ay", "bee", "see", "en" |
| x³, x⁵, x⁷ | "ex cubed", "ex to the fifth", "ex to the seventh" |
| 3!, 5!, 7! | "three factorial", "five factorial", "seven factorial" |
| π, 2π, 0.2π | "pi", "two pi", "a fifth of pi" |
| π⁄2 | "a quarter turn" (with π⁄2 on screen) |
| `%` | "modulo" |
| `&`, AND | "AND" |
| `<<`, `>>` | "shift left", "shift right" |
| `#define` | "hash-define" |
| FPU | "floating-point unit" |
| printf | "printf" ("print-eff") |
| 12.12345124 kg | "twelve point one two three four five one two four kilograms" |
| 10⁻³⁰, 10⁻³¹ | "ten to the minus thirty", "ten to the minus thirty-one" |
| 0.841468 | "point eight four one four six eight" |
| M2, Δ | not spoken ("squared distances", "the change") |
| 212,085,485,056 | "about two hundred and twelve billion" |
| 951, 1,463, 932, 813 (S5.6) | "nine fifty-one", "fourteen sixty-three", "nine thirty-two", "eight thirteen" |
| 1,254, 1,254.1 (S6.7) | "twelve fifty-four", "twelve fifty-four point one" |
| ± | "plus or minus" |
| {99, 3} | "ninety-nine, with a shift of three" |
| milliradians | "milliradians" |
| Q numbers | "Q numbers" ("cue numbers") |

## Appendix C: Build plan

- Current Remotion layout. The script is data, with `{cue}` marks and `<gap 4>` at the four pauses.
- All plotted and printed numbers come from `check/values.json`, written by `check/check.py`: the 50 readings and every average (S2), the Taylor error field (S4.4), the fixed-point sine curve (S4.8), the table values and errors (S5), Table 12-2 (S6.3).
- **Layout:** nothing under the top-left chapter pill (y < 100) or the progress bar (y ≥ 1030). Body text at least 26 px, labels at least 20 px, code at least 26 px. Any text over the chart room's busy art (instrument textures, the gridlines of S6.3, the contours of S4.4) sits on a parchment backing at 90% opacity. The reckoning strip (R1) is 140 px wide at the right edge; the tolerance vernier (R2) sits bottom right, above y = 1030.
- **3D and physics:** three.js gimbal (S4.2) and slide rule (S6.6) through `@remotion/three` with `--gl=angle` and `<Settle />`; Matter.js rack (S2.6) and balance (S4.6) baked per scene, with the outcome computed and the physics only for look; Rapier soft blocks (S7.1) as in P05, with softness about 22, 8 and 4; bake once per tab, `free()` after baking, and pin the final resting marks to the ones the slide states. Freeze every simulation during countdowns (none of these scenes is a pause scene).
- **Effects:** wrap each effect's HTML or SVG in `<HtmlInCanvas>`; keep the wrapper fully on screen and opaque (fade with an overlay).
- Draw the S2 graphs with D3 scales and `curveLinear` / `curveStepAfter`; draw the S5.3 staircase from the 13 table values, never by eye.
- Look at every `@end` frame with real timing before the full render.

## Appendix D: Decisions

- **Title.** *Good Enough to Steer By* is a working title. Alternatives: *Add, Shift, Look It Up*; *Precision You Don't Need*.
- **"Series" is the maths word.** The narration says "Taylor series" and "the series" only for the sum of terms; nothing refers to a set of videos.
- **Names in terms.** "Taylor series" and "Horner's scheme" are used because they are the words to look up; no person is described or credited. The one-pass variance method is described, and the viewer is told to look up "running variance", rather than naming its inventor.
- **Corrected code.** Every code line on screen is the corrected version (Appendix A, items 1, 2, 8). No slide shows the source's wrong line beside the right one; that would spend time on the source rather than the subject.
- **One video, not two.** It could split after S3 into *What Things Cost* (S0–S3, ~7.5 min) and *Add, Shift, Look It Up* (S4–S7, ~13.3 min). Recommended: keep it as one, since the scaling, tables and fixed point all depend on S1's price list.
- **Cuts if time is short,** in order: S2.6 (~30 s), S3.4 (~33 s), S5.7 (~30 s), S7.1 (~31 s). The full cut brings it to about 18 min 45 s.

## Appendix E: Coverage of the source

| Source | Beats |
|---|---|
| p. 341 accuracy against precision | S0.1, S0.2 |
| pp. 342–343 fast and slow operations, modulo, shifts, constants | S1.1–S1.3 |
| pp. 343–345 rolling and block averages (Figure 12-1) | S2.1, S2.4 |
| pp. 345–347 cumulative and median averages (Figure 12-2) | S2.5, S2.6 |
| pp. 348–350 the downside of integer maths (Figure 12-3) | S2.2, S2.3 |
| pp. 350–352 using an existing algorithm: variance | S3.1–S3.4 |
| pp. 352–353 factoring, Horner's scheme | S4.1, S4.2 |
| pp. 353–356 Taylor series (Figure 12-4) | S4.3, S4.4 |
| pp. 356–358 dividing by a constant (Table 12-1) | S4.5, S4.6 |
| pp. 358–360 scaling the input (Figure 12-5) | S4.7–S4.9 |
| pp. 361–364 implicit lookup tables (Figures 12-6, 12-7) | S5.1–S5.5 |
| pp. 365–367 linear interpolation (Figure 12-8) | S5.6 |
| pp. 367–369 explicit lookup tables (Figure 12-9) | S5.7 |
| pp. 369–372 fake floating point, temperature compensation (Figure 12-10) | S6.1 |
| pp. 372–376 rational numbers, precision (Table 12-2) | S6.2, S6.3 |
| pp. 376–377 addition | S6.4, S6.5 |
| pp. 377–379 multiplication and division | S6.6, S6.7 |
| pp. 379–380 machine learning | S7.1 |
| p. 380 look up the answer | S7.2 |
| p. 381 the sum from 1 to N | S7.2 (the example only) |
| pp. 380–381 further reading | left out |

**What was cut, and why.** At 41 pages this is the longest of these chapters, so it was compressed to the ideas a working programmer can use, each with one worked example:
- **Full code listings** (the block-average and two variance structs, the search and interpolation functions, the fake-float structs) are reduced to one-line sketches; the ideas are on screen, and a listing would take 20–30 s each to read.
- **The three-method variance comparison** is reduced to the overflow sum (S3.2–S3.3) and one integer trace of the third method (S3.4). The square-root approximation note and the "balloon" aside are cut.
- **Figure 12-10's three calibration curves** become one example (S6.1, S6.7); the other two add no new idea.
- **Fake-float division** gets one sentence (S6.6), as in the source.
- **Moving inference to a server, and the libraries named** in the machine-learning and look-it-up passages are cut or left unnamed (no product names).
- **The interview question** is cut except for its sum from 1 to N, used as the closing example of looking the answer up (S7.2). Its arbitrary-length arithmetic part is left out.
- **The reading list** is left out.
