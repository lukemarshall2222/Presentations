# Happens Before *(working title)*
### Memory ordering in Rust: why two threads can disagree about what came first, and how release and acquire settle it

*An outline for one video on Chapter 3, "Memory Ordering", of `material/Rust-Atomics-and-Locks.pdf`: PDF pp. 47–68 (printed pp. 46–67), including Figures 3-1 to 3-5, read from the page images. Tags like *[p. 49]* are PDF pages, for the builder only. Every program was compiled and run with rustc 1.98.1, edition 2024 (`../check/check.py`, cases `c3_*`). Every claim about which results are possible was checked by `../check/model.py`, which tries every execution the memory model allows for each small example: 20/20. Measurements are in `../check/MEASURED.md`.*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.** It never says "the book", "chapter", "section", "figure" or a page number, names no people, and promises no sequel. What an atomic is, and what compare-and-exchange does, are each recapped in one sentence.
- **The strange results are real.** The Mac these examples were checked on has an ARM64 processor, which does reorder memory operations. It printed the "impossible" `0 20`. The counts are shown as *measured on one ARM64 laptop*, never as a rule: other processors give other counts, including none.
- **Code is exact.** Anything drawn that isn't real output is labelled *illustration*.
- **Short gaps between scenes:** about 0.6 s, no end holds. **Three pause beats** (S2.2, S3.1, S4.5), each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time. During a countdown nothing moves but the ring. No device is used twice, except the recurring elements and named callbacks.
- **The world is an archive of family records and royal successions,** because the two ideas have the same shape. *Happens-before* behaves like *is an ancestor of*: it passes down the line, never loops, and says nothing about two cousins. One atomic variable's history behaves like a line of succession: one ruler at a time, in an order everyone agrees on. It is used lightly; the arrow diagrams carry the argument.
- **Heavy effects, each used once, for one meaning:**
  - `linearProgressiveBlur`: an order that can't be read, because no line connects the two (S2.3);
  - `fractalNoise`: a value out of thin air (S3.3);
  - `lightTrail`: everything before a release carried across to the acquire (S4.1);
  - `emboss`: the one official register of `SeqCst` (S7.1);
  - `venetianBlinds`: a fence dropping between operations (S8.1);
  - `thermalVision`: the heat of several cores sharing one variable (S9.3).

- **Storyboard built 2026-12-17:** 36 scenes, 268 stills, about 19:25. Where the storyboard differs from this outline, see `STORYBOARD_NOTES.md`.

---

## 0. Production frame

- **Target runtime:** about 17 min (13,700 characters of narration at about 14 a second). 11 sections, 36 beats. If it must split, the natural cut is after S5: "relaxed, release and acquire" is the part everyone needs, and "sequential consistency, fences and myths" stands alone with a one-minute recap.
- **Audience:** has used `AtomicBool` or `AtomicUsize` with an ordering copied from somewhere, and wants to know what the word means.
- **Thesis:** there's no single "now" that all threads share. The compiler and the processor reorder freely as long as one thread can't tell. Between threads, the only order you can rely on is the order you create. Mostly, you create it with one pair: release when you publish, acquire when you read.
- **One-line answer:** between threads, nothing comes before anything else unless you say so.

**Terminology** (say each once, where it first appears): reordering; memory ordering; memory model; happens-before; relaxed; total modification order; out-of-thin-air value; release, acquire, acquire-release; synchronize; consume; sequentially consistent; fence; compiler fence.

**Palette and roles:** the Rust series' kit: keywords violet, types teal, values gold, functions blue, errors red, success green. Threads: main cream, A orange, B blue, C slate. **Ordering colours, fixed for the whole video:** relaxed slate #9aa3b5, release gold #ffbf5e, acquire green #5fd99a, `SeqCst` violet #b39dff. Parchment ground for the archive scenes only: #2a251d with ink #e9dcc0.

**Recurring elements:**
1. the Rust code card and the terminal card;
2. **the descent chart:** operations as boxes, one column per thread, time running down. A solid arrow means *happens before*. If there's no path of arrows, there's no order. Every ordering claim in the video is read off this chart;
3. **the succession roll:** one atomic variable's values in order, along a horizontal scroll;
4. the countdown ring.

### Pause beats (4 s each)
1. **S2.2:** one thread stores 10 to X, then 20 to Y. Another loads Y, then X, and prints X and Y. All relaxed. Which can it print: `0 0`, `10 20`, `10 0`, `0 20`? *(All four.)*
2. **S3.1:** one thread adds 5 to X, then 10. Another loads X four times. Which can't it print: `0 0 5 15`, `0 5 0 15`, `0 15 15 15`, `0 0 10 15`? *(The second and the fourth.)*
3. **S4.5:** 7 is release-stored, 1 is added twice, 7 is release-stored again, then a relaxed swap makes it 10. A thread acquire-loads the 10. Which of these does it synchronize with? *(Only the second release-store of 7.)*

---

## S0. Cold open (~0.5 min)

**S0.1: The child without a parent** *[pp. 49–50]*
> One thread writes ten to X, and then twenty to Y. In that order. A second thread reads Y, then X. If it sees the twenty, the ten must already be there. It was written first. I ran this two million times. In more than two thousand of them, the second thread saw the twenty, and no ten. The processor isn't broken, and neither is the compiler. The mistake is in the word "first".

- *On screen:* functions `a` and `b`; terminal `0 20`. Label: *measured on one ARM64 laptop: 2,459 of 2,000,000; twenty more runs gave 1,689 to 3,419*.

*Animation, slide S0-1:* A parish register lies open. An entry for a child, *Y = 20*, is in clear ink. The line above it, for the parent, *X = 10*, is blank. A clerk's finger goes up the page to the empty line and stops. The tally of 2,000,000 runs fills in behind the page as fine grain, with 2,459 grains in red.

**S0.2: Title**
> So let's be careful about what comes before what.

- *On screen:* "Happens Before"; subtitle "memory ordering in Rust".

*Animation, slide S0-2:* The two words arrive in the wrong order, *Before* and then *Happens*, in two different inks. One arrow is drawn between them, and only that makes them swap into place.

## S1. Who moved my code? (~1.8 min)

**S1.1: The compiler does it** *[p. 47]*
> Start with one thread. Add one to a, add one to b, add one to a again. The compiler sees that nothing in between depends on the order. So it moves the two lines together and merges them: add two to a. That's not a theory. This is the real machine code, and there's a single add of two.

- *On screen:* `*a += 1; *b += 1; *a += 1;` beside the real ARM64 code of `c3_merge_asm`: `add w9, w9, #1`, `add w8, w8, #2`.

*Animation, slide S1-1:* A scribe is making a fair copy of a three-line page. The pen stops, the eye goes back and forth between lines one and three, and what's written in the copy is one line, `*a += 2`, and then `*b += 1`. The rough page slides under the fair one, and the machine-code card inks from the copy, two adds where the source had three.

**S1.2: The processor does it too** *[p. 47]*
> Then the processor has a go. Say b is close by, in its cache, and a has to come from main memory. Why stand around? It finishes b first. The result is the same, and this thread can never tell. Both rules, for the compiler and the processor, are the same: do what you like, as long as this thread can't notice.

- *On screen:* *the rule: one thread must not be able to tell*.

*Animation, slide S1-2:* An archivist has two requests. The box for *a* is on its way up from the basement in a slow lift. The folder for *b* is in the desk drawer. The archivist deals with *b* while the lift is still rising, then *a*, and hands both back together. The reader at the counter, looking the other way, gets exactly what was asked for.

**S1.3: Nobody asks about other threads** *[pp. 47–48]*
> This thread can't notice. Another one might. For ordinary data, Rust makes sure no other thread is looking while you change it. With atomics, other threads are looking. So for each atomic operation, you have to say what may be moved and what may not. You could imagine writing that out in full. Instead, you choose from a short list.

- *On screen:* `a.fetch_add(1, …)` with a polite letter to the compiler and processor as its second argument (a shortened paraphrase, tagged *not real Rust*); then `Relaxed`, `Release` / `Acquire` / `AcqRel`, `SeqCst`.

*Animation, slide S1-3:* The second argument of `fetch_add` unfolds downward into a long handwritten letter, "Dear compiler and processor…", pushing the closing bracket off the bottom of the card. The letter folds in half, and in half again, and again, until what's left between the brackets is one word. Three coloured tabs show which words it could be.

**S1.4: An agreement, not a machine** *[p. 48]*
> Those words are defined by a memory model. Rust's is mostly borrowed from C plus plus. It doesn't describe any real processor. It's an agreement. You follow its rules, and in return its guarantees hold on every machine, including ones that don't exist yet. The agreement never mentions caches or instructions. One rule you know already: two threads may store to the same atomic at once, but doing it to an ordinary variable is a data race, and that's undefined behaviour.

- *On screen:* *you* | *compiler and processor*; *atomic stores at the same time: fine*; *plain stores at the same time: undefined behaviour*.

*Animation, slide S1-4:* An old indenture: one sheet written out twice, then cut apart along a wavy line. One half goes to *you*, the other to *compiler and processor*. Three different processors come and go behind the second half, the last one only an outline marked *not built yet*, and the wavy edge still fits each time.

## S2. Happens before (~2 min)

**S2.1: Ancestors and cousins** *[pp. 48–49]*
> The model is built on one relationship: happens before. Within one thread it's simple. Each line happens before the next. Think of it like a family tree. Your grandmother came before your mother, and your mother before you. But who's older, you or a cousin in another country? The tree doesn't say. Between threads, that's the normal situation. Unless something connects them, there's no before and no after.

- *On screen:* the descent chart's first appearance: thread a, *store 10 to X* → *store 20 to Y*; thread b, *load Y* → *load X*; nothing across (Figure 3-1, redrawn).

*Animation, slide S2-1:* Two short lines of descent are inked side by side, each arrow drawn as the narration names it. The question "older?" is asked by a dotted line that tries to cross from one family to the other. It finds no path, hesitates at the gutter between them, and is blotted out. The people become the four operations, with the same arrows and the same gap.

**S2.2: Four results, and a pause** *[pp. 49–50]*
> So here are our two threads again. Both are relaxed, the weakest ordering, which never connects anything by itself. X and Y start at zero. Which of these could be printed? {pause} All of them. Zero zero, if the reader goes first. Ten twenty, if the writer does. Ten zero, if they overlap. And zero twenty. No single order of these four steps gives you that one. It's allowed anyway.

- *On screen:* `0 0`, `10 20`, `10 0`, `0 20`. Then the count for each from one run of 2,000,000: 1,704,302; 283,056; 10,183; 2,459.

*Animation, slide S2-2:* Four index cards, one per result. **Countdown: all four face up, no marks.** For the first three, the four operations shuffle into a single column that produces the result, and the card gets a tick. For `0 20` they shuffle through every order there is, six of them, and none fits. The column comes apart into its two threads, and *then* the card gets its tick. The measured counts are pencilled in under each.

**S2.3: Seeing it doesn't connect it** *[p. 50]*
> This is the part that goes against instinct. The reader saw the twenty. The twenty came from that store. Surely the store now happened before? No. With relaxed, seeing a value tells you the value, and nothing else. If it helps, think of it this way: from where the reader stands, the two stores seemed to happen the other way round.

- *On screen:* *seeing a relaxed value ≠ happens before*.

*Animation, slide S2-3:* A letter arrives at thread b's desk reading only *20*. Its left edge is sharp. Towards the right, where the sender, the date and everything that came before should be, the page falls away under `linearProgressiveBlur`. The reader tilts it to the light, and the blur doesn't lift. On the descent chart above, the 20 has been copied across, but no arrow has.

**S2.4: Two connections you already use** *[pp. 50–51]*
> Some things do connect threads. Spawning is one: everything before the spawn happens before the new thread. Joining is another: everything in the thread happens before whatever follows the join. So look at X here. The new thread loads it. It can't see zero, because one was stored before the spawn. It can't see three, because that comes after the join. One or two, though? Either. Nothing orders that load against the second store.

- *On screen:* the listing with `X.store(1)`, spawn, `X.store(2)`, join, `X.store(3)`, all relaxed; the chart (Figure 3-2, redrawn). Real run: only 1 and 2 were seen in 20,000 tries.

*Animation, slide S2-4:* The chart is drawn as a family that separates and reunites: one line forks at *spawn*, and the branch comes back in at *join*. The load sits on the branch. The values 0 and 3 try to reach it, and each is stopped by tracing a solid path of arrows that puts it too early or too late. 1 and 2 both reach it, and it flickers between the two and settles on neither.

## S3. What relaxed does promise (~1.6 min)

**S3.1: One line of succession, and a pause** *[pp. 51–52]*
> Relaxed isn't a free-for-all. Every single atomic variable has one history, an order of values that all threads agree on. Here X goes from zero to five to fifteen. Think of rulers on a throne. News may reach you late, but you never hear of the old king again after the new one. Four loads, one after another. Which of these can't happen? {pause} The second goes back from five to zero. And the fourth has a ten, which X never was. The others are just late news.

- *On screen:* `X.fetch_add(5, Relaxed); X.fetch_add(10, Relaxed);` and `0 0 5 15`, `0 5 0 15`, `0 15 15 15`, `0 0 10 15`. Label: *total modification order*.

*Animation, slide S3-1:* The succession roll's first appearance: three reigns, 0, 5, 15, on a scroll. A distant town strikes its coins with whatever head it last heard of. **Countdown: four rows of four coins, unmarked.** Each row is then laid along the roll: a pointer may stay or jump ahead. In row two it would have to turn back, and the coin is rejected. In row four the head of *10* matches nobody on the roll.

**S3.2: Everyone agrees which** *[p. 52]*
> Now two threads add, one five and one ten. Two histories are possible: through five, or through ten. You can't know in advance which it will be. But only one of them happens, and everyone sees the same one. With a hundred threads watching, if one of them ever sees a ten, then none of them can ever see a five.

- *On screen:* `0 → 5 → 15` or `0 → 10 → 15`.

*Animation, slide S3-2:* Two rival rolls hang side by side, with a crowd of small onlookers in front. One onlooker raises a flag reading 10. At that instant, the roll through 5 is cut from its rod and falls, and the flags that go up across the rest of the crowd can only be 0, 10 and 15.

**S3.3: Out of thin air** *[p. 53]*
> There's one oddity on paper. Each of these threads copies one variable to the other. Both start at zero, so what else could they ever hold? Read the rules literally, and they allow thirty-seven. Y is thirty-seven because X was, and X is because Y was. It's a fault in the theory, and how best to write a rule that forbids it is still an open problem. No real machine does this. You can ignore it.

- *On screen:* `Y.store(X.load)`, `X.store(Y.load)`; `37?` Label: *theory only; never happens in practice*.

*Animation, slide S3-3:* A portrait of *37* condenses out of `fractalNoise` inside an empty frame. Its caption reads *child of 37*. The line of descent leaves the frame, goes round once, and comes back into the same frame from above: its own grandparent. The archivist stamps nothing, shakes their head and turns the frame to the wall, and the noise clears.

## S4. Release and acquire (~2.9 min)

**S4.1: Send everything at once** *[pp. 53–54]*
> Now for the pair that does most of the work. One thread writes the data, then sets a ready flag, with release. Another thread reads the flag, with acquire. If the acquire sees what the release wrote, the two are connected. And not just the flag. Everything the first thread did before the release happens before everything the second does after the acquire. So once ready is true, the data must be a hundred and twenty-three. No other result is possible.

- *On screen:* the `DATA` / `READY` listing, with the comments `// Everything from before this store ..` and `// .. is visible after this loads true.`; the chart (Figure 3-3, redrawn).

*Animation, slide S4-1:* Boxes pile up in thread A's column: *store 123 to DATA* and two unlabelled earlier ones. At *store true to READY (release)* the pile is tied with a gold cord. Thread B's column ticks through *load false*, *load false*, and then *load true (acquire)*, in green. On "connected", a `lightTrail` runs from the gold knot to the green box, carrying the outlines of the whole pile with it, and the chart's first crossing arrow is left where it passed. `123` lights at the end.

**S4.2: Which goes where** *[pp. 53–55]*
> Release is for storing. Acquire is for loading. Some operations do both, like fetch and add, or compare and exchange. Acquire then applies to the loading half, and release to the storing half. To get both, use acquire release. The names come from locks: you release a lock when you're done, and the next thread acquires it. And remember, it takes two. A release that nobody acquires connects nothing.

- *On screen:* a small table: *store*: `Release`; *load*: `Acquire`; *both*: `AcqRel`.

*Animation, slide S4-2:* A two-part brass seal, the kind where each half of the pattern is useless alone. The gold half is pressed on a store, the green half on a load. Offered to the wrong kind of operation, each half slides off. For `fetch_add`, the operation opens like a locket, with *load* on one side and *store* on the other, and takes a half on each. Last, a lone gold half waits on a store with nothing opposite it, and no arrow appears.

**S4.3: Then the data can be ordinary** *[pp. 55–56]*
> Make everything relaxed instead, and the reader could see ready turn true and still load a zero. With the pair in place, the two uses of the data can never overlap. So the data doesn't have to be atomic at all. Rust's type system can't see that argument, though. Ordinary borrowing refuses to compile. So you use unsafe, and you write down your reason: nothing else touches the data until the flag is set, and nothing changes it after.

- *On screen:* ``error[E0502]: cannot borrow `data` as immutable because it is also borrowed as mutable``; then `static mut DATA: u64 = 0;` with its two `// Safety:` comments.

*Animation, slide S4-3:* A chart with `DATA` as a plain box, not an atomic one. The two accesses to it, one in each column, light up, and the two columns slide up and down against each other like sash windows, trying to bring them level. The crossing arrow always stops them short. The borrow checker appears as a reader with a magnifier who inspects each column carefully but never looks at the gutter between them, where the arrow is. A handwritten `// Safety:` note is pinned exactly there.

**S4.4: Which seven?** *[p. 57]*
> Two threads both store a seven, with release. A third loads a seven. Which thread is it now connected to? A seven is a seven. But in the history of that variable they're two separate events, like two kings with the same name. You're connected to the one you read. Suppose there was a six in between, and you've already seen the six. Then your seven must be the later one.

- *On screen:* the roll: 0 · 7 (release, thread two) · 6 (relaxed) · 7 (release, thread one).

*Animation, slide S4-4:* The succession roll gains regnal numbers: both reigns are captioned *Seven*, and then a small *the First* and *the Second* are written in after them. A reader's pointer lands on a 7 and a fork of two faint threads runs back to both. The pointer's earlier stop, on 6, is then inked in. Everything to the left of it is shaded *past*, and the fork loses one arm.

**S4.5: Heirs and usurpers, and a pause** *[pp. 57–58]*
> One more rule. A connection can survive changes made by operations that read and write in one step. Each of those takes its value from the one before, like an heir. A plain store doesn't. It replaces what was there, like a usurper, and the line is broken. So: seven is stored with release. One is added, then one again. Then another thread stores seven, with release. Then a relaxed swap makes it ten. You acquire the ten. Which are you connected to? {pause} Only the second seven. The swap inherits from it. And that seven was a plain store, so the line goes back no further.

- *On screen:* the roll: 0 · 7 *release-store* · 8 *relaxed add* · 9 *release add* · 7 *release-store* · 10 *relaxed swap*. After the answer, the other case: *acquire the 9, and you're connected to the 9 and to the first 7*.

*Animation, slide S4-5:* Each reign on the roll is a coat of arms. `fetch_add` and `swap` quarter the old arms into the new shield: 8 and 9 both carry the first 7's gold corner. The plain store of the second 7 snaps the hanging chain between shields and puts up a fresh one. **Countdown: shields still, chain links hidden.** Reading back from 10, gold light passes along the links to the second 7 and stops at the broken chain. Then the same from 9: it passes 9, crosses 8, and reaches the first 7.

## S5. Two patterns built on it (~1.8 min)

**S5.1: How a lock works** *[pp. 58–59]*
> This is what's inside a lock. To lock it, change false to true with compare and exchange, using acquire. To unlock, store false, using release. So each unlock happens before the next lock. Everything one thread did while it held the lock is visible to the next thread that holds it. Nobody touches the data at the same time, and nobody sees stale data. Here, a thread that finds it locked just gives up. If you try to lock and fail, you don't touch the data, so relaxed is fine for the failure case.

- *On screen:* the `LOCKED` / `DATA` listing, with `Acquire, Relaxed` and `Release` in their colours; the chart (Figure 3-4, redrawn). Small: `LOCKED.swap(true, Acquire) == false` *also works*.

*Animation, slide S5-1:* The reading room has one ribbon bookmark, and only whoever wears it may write in the great ledger. Two threads' columns step down the chart like a staircase: lock (green), write, unlock (gold), and the ribbon passes from the gold box to the next green one. Each new holder opens the ledger to find every earlier line already there in dry ink. A third thread reaches for the ribbon while it's being worn, finds nothing, and walks off.

**S5.2: Publish a pointer** *[pp. 59–60]*
> Second pattern. You want to create something large once, the first time it's needed, without making any thread wait. It's too big for an atomic. So use an atomic pointer to it. Null means "not made yet". Build the data in a box, and then swap null for your pointer, in one step. Relaxed won't do here, because we're sharing two things: the pointer, and what it points to. Release when you put the pointer in, so the data is finished before anyone can find it. Acquire wherever you read it.

- *On screen:* the `get_data` listing in two parts, with the three orderings lit: `load(Acquire)`; `compare_exchange(null, p, Release, Acquire)`.

*Animation, slide S5-2:* A card catalogue with one empty drawer, labelled `PTR: null`. In a back room, a large manuscript is bound and shelved, page by page. Only when the last page is in does the shelf mark go into the drawer, gold-edged. A ghosted second version runs beside it, relaxed: the shelf mark arrives first, and a reader following it finds a shelf with half a manuscript on it.

**S5.3: Three threads, one box** *[pp. 60–61]*
> Watch three threads. A and B both find null, and both build the data. A gets its pointer in first. B's exchange fails, and the error holds A's pointer. So B throws its own box away, so as not to leak it, and uses A's. Notice that B has now read the pointer through that failed exchange, so the failure case needs acquire as well. C comes later, finds the pointer at once, and uses it. Three threads, one box.

- *On screen:* the chart with three columns (Figure 3-5, redrawn). Real run: `made 2, freed 1, all three threads share one box: true`.

*Animation, slide S5-3:* The chart plays in three columns. Boxes A and B are drawn in two tints of the same parchment. When B's exchange fails, a green arrow comes across from A's release into that very box, the one marked *failed*. Box B is lifted off its shelf, folded flat and gone. A second green arrow runs on to column C. All three columns end with the same box A, drawn once, with three lines leading to it.

## S6. The one that isn't there (~0.7 min)

**S6.1: Consume** *[p. 61]*
> Look at that reader again. It can't follow a pointer it hasn't got yet. So isn't acquire more than it needs? There is a lighter idea, called consume. It only orders the work that depends on the value you loaded: following it, or using it as an index. On modern processors, that costs nothing extra.

- *On screen:* `*x`, `array[x]`, `table.lookup(x + 1)` *depend on x*; `other.load()` *doesn't*.

*Animation, slide S6-1:* A descent chart of one thread's operations after the load. Red ink is dropped on `x`, and it runs down only the lines of direct descent: `*x`, `array[x]`, `x + 1` and then the lookup. Siblings that don't descend from `x` stay uninked, even though they're nearer.

**S6.2: Why nobody has it** *[p. 62]*
> The trouble is keeping track of "depends on". This expression uses x. Simplify it, and it's just two. The compiler did its job, and the dependence is gone. Nobody has found a practical way round that. So every compiler treats consume as acquire, and Rust doesn't offer it at all.

- *On screen:* `x + 2 - x` → `2`.

*Animation, slide S6-2:* The expression stands on the chart, linked to `x` above it. An algebra teacher's pencil strikes through `x` and `- x`, in the ordinary way. As the second stroke lands, the link up to `x` comes loose at its lower end and dangles. The word *Consume*, on S1-3's list of tabs (callback), was never there: the gap between two tabs is shown, and closes up.

## S7. One order for everyone (~1.3 min)

**S7.1: Sequentially consistent** *[p. 62]*
> The strongest ordering is sequentially consistent. Rust calls it SeqCst. It does what acquire and release do, and adds something. All the SeqCst operations in the whole program, on every variable, fall into one single order that all threads agree on. It can pair with an acquire or a release too, but the single order only covers operations that are SeqCst themselves.

- *On screen:* *each variable has its own roll* → *`SeqCst`: one register for all of them*.

*Animation, slide S7-1:* Several succession rolls, one per variable, hang at different heights with nothing to line them up. An official register opens beneath them. Each violet operation leaves its roll and is pressed into the register with `emboss`, one numbered line at a time, raised from the page. The slate, gold and green ones stay on their rolls, flat.

**S7.2: When you need it** *[pp. 62–63]*
> Here's a case that needs it. Two threads, and a string only one of them may touch. Each one raises its own flag, then checks the other's. If the other flag is down, go ahead. With SeqCst, one of the two stores comes first in the single order. So whoever checks second must see a flag. They can't both go in. They might both stay out. With relaxed, both saw a lowered flag about four times in ten. Release and acquire don't fix it. It's less common, but in two million tries I saw it thousands of times. With SeqCst, never, in forty million.

- *On screen:* the `A` / `B` / `S` listing. Table, *both saw "down"*, twenty runs of 2,000,000 each: `Relaxed` 759,366 to 900,150 a run; `Release` / `Acquire` 11,910 to 149,360; `SeqCst` 0.

*Animation, slide S7-2:* Two claimants to one chair, each with a banner and a spyglass. Each raises a banner, then looks across. Under relaxed, each spyglass still shows the other's pole bare, since the banner hasn't come into view yet, and both step towards the chair. The scene resets. Under SeqCst, the two *raise* lines are pressed into the register first, and there's no way to write the four lines in which both *look* lines come above the other's *raise*. One steps forward, the other sits down.

**S7.3: Rarely needed** *[pp. 62–63]*
> That pattern, store one thing and then look at another, is behind virtually every real use of SeqCst. It's rare. In nearly all cases, release and acquire are enough.

- *On screen:* *store mine, then load yours* → `SeqCst`; *everything else* → `Release` / `Acquire`.

*Animation, slide S7-3:* A long archive shelf of identical gold-and-green spines slides past. Once, a single violet spine goes by. The shelf backs up until the violet one is centred, and it is pulled out far enough to read its title: *mine, then yours*.

## S8. Fences (~2 min)

**S8.1: Ordering without an operation** *[p. 63]*
> You can also set an ordering apart from any one variable, with a fence. A release store can be split into a release fence and then a relaxed store. An acquire load can be split into a relaxed load and then an acquire fence. Mind the order. The release fence goes before the store. The acquire fence goes after the load. It may cost an extra instruction.

- *On screen:* `a.store(1, Release);` → `fence(Release); a.store(1, Relaxed);` and `a.load(Acquire);` → `a.load(Relaxed); fence(Acquire);`.

*Animation, slide S8-1:* The gold is drawn out of the word `Release` in the store, which turns slate, and pours into a slatted blind that comes down just above it with `venetianBlinds`. The same happens in green just below the load. Earlier operations in the thread press against the top of the gold blind and can't slip below it.

**S8.2: One fence, many variables** *[p. 64]*
> Why bother? Because a fence isn't tied to one variable. Here's one release fence, followed by three stores. In the other thread, three loads, and then one acquire fence. If any one of those loads sees its store's value, everything before the first fence happens before everything after the second. One pair of fences has done the work of three pairs of operations.

- *On screen:* the two-thread listing with `A`, `B`, `C`; *any one is enough*.

*Animation, slide S8-2:* Two riverbanks, with a stone wall along each, the two fences. Three ropes are thrown across, one per variable, and two fall short into the water. One catches. At that moment a whole footbridge unrolls along that single rope from wall to wall, and everything behind the first wall can cross.

**S8.3: Only when it matters** *[pp. 64–65]*
> A fence can also be conditional. Load a pointer relaxed. If it's null, you're done, and you paid for nothing. If it isn't, put up an acquire fence, and then follow it. Here's the same trick on a bigger scale. Ten threads each compute a result and set their own flag with release. Main reads all ten flags, relaxed. If any are set, it uses one single fence, and then reads just the results that are ready.

- *On screen:* the conditional fence; then the ten-flag listing, trimmed to `READY[i].load(Relaxed)`, `fence(Acquire);` and the final loop. Real run, with three slow threads: `data0 = 0` to `data6 = 36`.

*Animation, slide S8-3:* Ten pigeonholes in the archive's front desk, each with a small shutter. A clerk runs a finger along all ten without stopping: seven are up, three are down. Only now does the clerk put on one pair of white gloves, a single time, and lift out the seven documents one after another. In the null case, the gloves stay folded on the desk.

**S8.4: Two kinds that surprise people** *[pp. 63, 65–66]*
> Two warnings. A SeqCst fence does take part in the single order. The relaxed operations around it don't. So you can't swap a SeqCst operation for a relaxed one and a fence, as you can with the others. For our two flags, though, a SeqCst fence between the store and the load is enough, and it may be faster. And there's a compiler fence, which holds back only the compiler. The processor ignores it. That's rarely what you want, except for something like an interrupt handler that runs on the same core.

- *On screen:* `A.store(true, Relaxed); fence(SeqCst); if !B.load(Relaxed) {…}`: both saw "down" in 0 of 40,000,000 tries; `compiler_fence`: *compiler: held; processor: not held*.

*Animation, slide S8-4:* Two guards stand at one gate in the archive corridor, *compiler* and *processor*. For `fence`, the rope is held by both, and a cart of operations stops. For `compiler_fence`, one of them lets go, and the cart noses round that side. Before this, the first half is one quick comparison: the violet fence line is pressed into S7-1's register (callback), and the two slate operations beside it stay off the page.

## S9. Six myths (~2.2 min)

**S9.1: "Stronger means sooner"** *[p. 66]*
> Let's clear up some myths. First: I need a stronger ordering so that other threads see my change right away. No. The memory model says nothing about time. It says in which order, never how soon. Relaxed values arrive just as promptly. A stronger ordering doesn't make your data travel faster. It may slow your program down.

- *On screen:* *order ✓ · time ✗*.

*Animation, slide S9-1:* A grandfather clock stands in the archive, and its face comes away in the archivist's hands: behind it there is no movement, only a descent chart. Two messengers then set off together, one in slate and one in violet, and reach the door in the same step.

**S9.2: "My build, or my chip, doesn't reorder"** *[pp. 66–67]*
> Second: I've turned optimization off, so I don't need to care. The processor still reorders, and the compiler still changes some things. Third: my chip runs everything in order, so I don't need to care. It may be a tiny one with a single core. The risk is much lower, but the compiler can still act on a wrong ordering. Both have to behave, and you only control one of them, partly.

- *On screen:* *optimization off: the processor still reorders* / *simple processor: the compiler still does*.

*Animation, slide S9-2:* A document with two separate wax drips on it, each still warm, labelled *compiler* and *processor*. Cool one with a breath and the other still smudges the line of text beneath it. Swap them round, and it's the same.

**S9.3: "Relaxed is free"** *[p. 67]*
> Fourth: relaxed operations are free. Nearly true. On modern processors, a relaxed load or store is the same instruction as an ordinary one. I compared them, and it is. But sharing isn't free. Writing to a variable on my machine got between fourteen and thirty-six percent slower once three other threads were reading it. The cores have to keep agreeing on its value, whatever ordering you choose.

- *On screen:* `ldr w0, [x0]` for both; *stores: 0.53–0.58 ns alone, 0.64–0.75 ns with three readers* (five runs, *measured on one ARM64 laptop*).

*Animation, slide S9-3:* The two machine-code cards slide over each other and become one. Then a plan of four processor cores round one variable, seen in `thermalVision`: with one core using it, the lines are cool blue. Three more cores start to look, and the paths between them and the variable glow orange, while the variable's own box goes white-hot.

**S9.4: "SeqCst is the safe default"** *[p. 67]*
> Fifth: just use SeqCst everywhere. It's always correct. If a weaker ordering is correct, SeqCst is too, that's true. But a wrong algorithm stays wrong with any ordering. And SeqCst tells whoever reads your code: this depends on the order of every SeqCst operation in the entire program. Release says something much smaller: look for the acquire on this same variable. So treat SeqCst as a sign that something clever is going on, or that someone didn't stop to think.

- *On screen:* `Release` *"find the matching acquire"* / `SeqCst` *"consider everything"*.

*Animation, slide S9-4:* Two reviewers at two desks. One has a file marked `Release`, with a single green string tied to it that leads to one other file. The other opens a file marked `SeqCst`, and violet strings run from it to every cabinet in the room. The second reviewer slowly looks up at all of them.

**S9.5: "Acquire-store"** *[p. 67]*
> Last: SeqCst gives me an acquire store, or a release load. There's no such thing. Acquire is for loads, release is for stores, and SeqCst doesn't change that. Two stores can't connect to each other as release and acquire. Write it in Rust, and it won't even compile.

- *On screen:* ``error: atomic stores cannot have `Acquire` or `AcqRel` ordering``.

*Animation, slide S9-5:* S4-2's two half-seals (callback) are offered the wrong way round, green to a store and gold to a load, this time pushed harder. The compiler message slides up between them like a tray and carries both halves away.

## S10. Recap (~0.6 min)

**S10.1: Which word do I write?** *[pp. 67–68]*
> So which word do you write? If only this one variable matters, relaxed. A counter, a progress number, a stop flag. If it tells another thread that something else is ready, release to say it, acquire to hear it. If each thread has to announce itself and then look at the other, SeqCst. And if you only remember one thing: between threads, nothing comes before anything else, unless you say so.

- *On screen:* three rows: *just this value* `Relaxed`; *this means something else is ready* `Release` → `Acquire`; *announce, then look* `SeqCst`.

*Animation, slide S10-1* (callbacks): The parish register from S0-1, with the child's entry and the blank line above. This time Y's entry is written in gold and read in green. One arrow crosses the page, and the ink of the line above, *X = 10*, comes up in full. The terminal reads `10 20`, and the red grains behind the page fade to nothing.

---

**Video (2026-12-17).** `out/rust-atomics-part3.mp4`, 16:49, 1920×1080 at 30 fps, 11 chapters, 36 scenes. It was voiced by Clyde on eleven_v4 (about 13,900 characters). S1.1 and S1.2 speak of "the first" and "the second" variable, not a and b, because a lone "a" reads as the article. S1.3, S4.4, S5.3 and S9.1 end on a reveal and hold 0.5 s longer. S3.1, S4.5 and S7.1 bring their first picture in earlier, so none sits on an empty stage for long. The three countdowns are silent, and only the ring moves during them. The transcript check found only spelling differences; it writes "seek C S T" as SeqCst. It plays from `deck/`.

## Appendix A: Checks and corrections

1. **`../check/model.py`** (20/20) confirms, by trying every execution the model allows: the four results on p. 49, and that no single order gives `0 20`; that release and acquire, or a pair of fences, remove it; the possible and impossible lines on p. 52; that all threads agree on one history; both "which seven" cases on p. 57, including *after seeing the 6*; that acquiring the 9 connects to the second and fourth events, and acquiring the 10 only to the fifth; the one-fence, three-variable example on p. 64; and for p. 62's flags, that both-down is possible with relaxed and with release/acquire, and impossible with `SeqCst` or with relaxed plus a `SeqCst` fence. It doesn't cover non-atomic data, consume, or the out-of-thin-air values (S3.3 rests on the source).
2. **`../check/check.py`:** all `c3_*` cases match their recorded results.
3. **The hardware results are measurements, not proof.** Seeing a result shows that it can happen. Not seeing one shows nothing; the "can't happen" claims rest on item 1. S7.2's "never" for `SeqCst` is backed by both.
4. **Release/acquire in S7.2 varies a great deal.** The first four runs gave 0, 0, 0 and 8; the next twenty gave 11,910 to 149,360. The slide uses the twenty. Nothing in the program changed, so it depends on what else the machine is doing. The claim on the slide is only that it can happen; the model check confirms that it's allowed.
5. **The `DATA.push('!')` listings** (pp. 58, 62) no longer compile as printed in edition 2024: creating a reference to a `static mut` is an error by default (`c3_lock`). They compile with `#[allow(static_mut_refs)]`, or in edition 2021 with a warning. Show the printed line with the small note *edition 2021*. The video's other `static mut` listings compile as printed.
6. **The relaxed add in p. 57's list** is "a chain": the source says the connection survives "any number of fetch-and-modify and compare-and-exchange operations". The picture of heirs and a usurper is this outline's.
7. **An apparent contradiction in the source.** P. 63 recommends relaxed operations with a `SeqCst` fence in place of `SeqCst` operations, and p. 65 says a `SeqCst` operation can't be split into a relaxed one and a fence. Both are right: the fence works for the store-then-load pattern when it stands between the two, in both threads, but it isn't a general replacement. S8.4 says both.
8. **"Relaxed load and store are the same instructions as plain ones"** (p. 67) was confirmed on ARM64 (`c3_merge_asm`): `ldr` and `str`. The acquire load is `ldapr`, and the release and `SeqCst` stores are both `stlr`.
9. **S1.3's letter** is shortened and paraphrased from the source's joke, not copied.
10. **"Compilers still change things with optimization off"** (p. 66) is the source's claim and wasn't tested.

## Appendix B: Coverage

| PDF pages | Topic | Beats |
|---|---|---|
| 47 | reordering by compiler and processor | S1.1, S1.2 |
| 47–48 | why atomics must say; the available orderings | S1.3 |
| 48 | the memory model; atomic and non-atomic stores | S1.4 |
| 48–50 | happens-before; the X/Y example; Figure 3-1 | S0.1, S2.1–S2.3 |
| 50–51 | spawning and joining; Figure 3-2 | S2.4 |
| 51–52 | relaxed; total modification order | S3.1, S3.2 |
| 53 | out-of-thin-air values | S3.3 |
| 53–55 | release and acquire, `AcqRel`; Figure 3-3; the names | S4.1, S4.2 |
| 55–56 | non-atomic data with `unsafe` | S4.3 |
| 57–58 | formally: which store; chains of read-modify-write | S4.4, S4.5 |
| 58–59 | locking; two orderings; `swap`; Figure 3-4 | S5.1 |
| 59–61 | lazy initialization with a pointer; Figure 3-5 | S5.2, S5.3 |
| 61–62 | consume | S6 |
| 62–63 | `SeqCst`; the two-flag example | S7 |
| 63–65 | fences: equivalents, several variables, conditional, ten flags, `SeqCst` fence | S8.1–S8.4 |
| 66 | compiler fences | S8.4 |
| 66–67 | the six misconceptions | S9 |
| 67–68 | summary | S10.1 |

*Dropped:* process-wide memory barriers (`membarrier`, `FlushProcessWriteBuffers`), which are outside Rust's memory model; `std::array::from_fn` as a tip; the C++20 standard's note on consume; the pointer to a later experiment.

## Appendix C: Pronunciation
- `SeqCst` is spoken "SeqCst" as "seek C S T" at first, with "sequentially consistent"; test it in the voice, and fall back to "sequentially consistent" throughout if it's unclear. `AcqRel` is spoken "acquire release".
- X and Y: "ex" and "why" are at risk of being heard as words. Keep them mid-sentence and check the transcript. `0 20` "zero twenty"; `10 0` "ten zero".
- "Consume" con-SOOM; "usurper" you-ZUR-per; "synchronize" only where needed, "connected" elsewhere.
- "C plus plus" is written out. "fourteen and thirty-six percent" in words.

## Appendix D: Device ledger

S0-1 the parish register with a blank line · S0-2 two words swapped by an arrow · S1-1 a scribe's fair copy · S1-2 the basement lift and the desk drawer · S1-3 a letter folded to one word · S1-4 an indenture cut along a wavy line · S2-1 a question between two families · S2-2 four index cards and six orders · S2-3 `linearProgressiveBlur` on a letter · S2-4 a family that parts and reunites · S3-1 coins struck with late news · S3-2 a roll cut from its rod · S3-3 `fractalNoise`, its own grandparent · S4-1 `lightTrail` from a corded pile · S4-2 a two-part seal · S4-3 sash windows, and a reader who misses the gutter · S4-4 regnal numbers · S4-5 quartered shields on a chain · S5-1 the ribbon and the ledger · S5-2 a shelf mark in an empty drawer · S5-3 a box folded flat · S6-1 red ink down the line · S6-2 a pencil that cuts a link · S7-1 `emboss`, the register · S7-2 two claimants with spyglasses · S7-3 one violet spine · S8-1 `venetianBlinds` · S8-2 three ropes and a footbridge · S8-3 one pair of white gloves · S8-4 a rope held by two guards · S9-1 a clock with no movement · S9-2 two warm wax drips · S9-3 `thermalVision` · S9-4 strings from one file · S9-5 callback to the seal · S10-1 callback to the register.

**Rejected because earlier outlines use them:** an observatory and starlight for "no shared now" (*RTIC guide part 5*); an archaeological dig for layers of history (*Boxes, Beeps and Probes*); two clocks that disagree (*Spawn and Await*); lead type being set, for reordering; calipers; pedigree collapse (*Types From Types*, which also draws on family trees, for a different subject). **A cousin elsewhere:** the footbridge (*Checking the Chatbot*); here the point is that one rope of three is enough.
