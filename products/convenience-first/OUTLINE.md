# Convenience First
### What programming languages are for, where they came from, and how a program gets run
*An explainer for Chapter 1, "The Role of Programming Languages", of R. Sethi, Programming Languages: Concepts and Constructs, 2nd ed. (Addison-Wesley, 1996), book pp. 3–24 (PDF pp. 23–44), with the Part I opening on book pp. 1–2 (PDF pp. 21–22). The source is a scan in `material/PL-con-con.pdf`; figures were read from the page images, since the scan's text layer garbles them.*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video and needs no programming language in particular.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "the author", "Section 1.3", "Figure 1.4", "Example 1.2" or "Exercise 1.9". Section tags like *[§1.2]* are production notes only.
- **Forward references are dropped.** The source points ahead ("developed in Section 3.1", "Chapter 8 treads a middle ground", "Parts II–V"). The video says none of it and never promises a sequel.
- **It is honest about dates.** The source's picture of the language world ends in the mid-1990s (C++ standard, Ada 95). The video presents the family tree as history up to then and never makes the source's present-tense claims ("Pascal and C continue to be popular") as claims about today.
- **Short gaps between scenes:** about 0.6 s, no end holds. **Three pause-and-try beats** (S2, S4, S7), each with the 4-second countdown ring.
- **One animation per slide.** Each section ends with a list of its slides, and each slide has one animation idea. The rules for that list:
  - Each animation shows the idea the narration is on (how the machine steps, what the translation does, where the error hides). None is decoration.
  - No device is used twice. The exceptions are the three recurring elements below and one deliberate callback: S4-5 untangles the goto arcs drawn in S2-4.
  - Restraint: at most one moving idea per slide, and it moves only while the narration is on it. The heavier tools appear once each: CSS 3D (S5-2), `glow` (S5-1), `thermalVision` (S7-5), `<Trail>` (S5-4) and `<CameraMotionBlur>` (S4-4). The CSS `Lens` appears once (S2-2). Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolatePath`).
  - Anything drawn that is not in the source is labelled on screen as an illustration ("for example", "stylized"); Appendix A.13 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~21 min (9 sections, 30 slides). If it must come in under 20, use the cuts in Appendix D. |
| **Assumed audience** | Someone who has written a little code in at least one language and wonders why there are so many languages and what actually happens when a program runs. No background in compilers, history or theory is needed. |
| **Thesis** | Programming languages are notations for specifying, organizing and reasoning about computations. Every language balances two pulls: making computing convenient for people, and using the machine efficiently. Convenience comes first, because without it efficiency is irrelevant. Machine language is exact but unreadable. Assembly makes each instruction readable, but programs stay convoluted. Higher-level languages won because they are readable, portable and checkable. The real problem is scale: a single missing word can destroy a rocket, and testing cannot prove that no such word is missing. So a language's deeper job is to organize computations so they can be understood one piece at a time. Four ways of thinking grew from that: imperative, functional, object-oriented and logic. Whatever the language, a program reaches the machine in one of two ways: it is compiled down to the machine, or the machine is raised up to the language by an interpreter. |
| **One-line answer** | A language exists to make computation convenient for people first and efficient second; it fights the problems of scale by giving programs structure, and it reaches the machine by being translated down or interpreted up. |

**Terminology (say each once, when it first appears):**
- **Programming language:** a notation for specifying, organizing and reasoning about computations.
- **Machine language:** the computer's native notation, the one it responds to directly. **Code** first meant machine language; now it means any program text.
- **Assembly language:** machine language with names and symbols in place of the numeric codes for operations, values and storage locations.
- **Higher level:** independent of the underlying machine. **General purpose:** applicable to a wide range of problems.
- **Portable:** runs on different machines with little or no change. Another word for machine independence.
- **Random-access machine (RAM):** a model computer with a memory, a program, an input file and an output file.
- **Code inspection / program testing:** people reading someone else's program line by line / running the program on sample input.
- **Paradigm:** a way of thinking about programming. **Imperative:** a computation is a sequence of actions. **Functional:** a computation is built from functions applied to values. **Object-oriented:** objects grouped into classes and subclasses. **Logic:** facts and rules, and queries answered by reasoning.
- **Compiler:** a translator from a **source** language to a **target** language, usually machine code. **Translation time / run time:** when the translation happens / when the target code runs, later.
- **Interpreter:** a higher-level machine that runs programs in the language directly, taking the program and its input together.
- **Static / dynamic property:** evident from the program text / evident only when the program runs.

### Visual language
- **Canvas:** dark background, rounded cards, Figtree for text, JetBrains Mono for code, bits, instructions and memory cells.
- **Colours for the whole video:**
  - **Amber:** the machine: bits, registers, memory, target code.
  - **Blue:** people and notation: source text, formulas, readable programs.
  - **Red:** errors and failure (the missing *not*, the endless loop).
  - **Green:** checks, answers and the takeaway banner.
  - **One hue per paradigm** for S5's family tree, reused on every later mention: imperative (gold), functional (teal), object-oriented (violet), logic (rose). Concurrent languages appear only on the tree, in grey.
- **Code panels** show the source's programs exactly, with these typographic fixes: `≥` where the scan shows `2` or `20`, and `M[0]` where it shows `M[O]`. The RAM's `:=` is read "gets".
- **Never more than ~4 lines of text** on screen besides a code panel. Lists build one item at a time.

### Recurring elements
1. **The two pulls.** A balance with *convenient for people* (blue) on one pan and *efficient for the machine* (amber) on the other. It is set in S0, is weighed again in S3 (one team gave up some speed and would not go back) and in S7 (compiling versus interpreting), and is the closing image.
2. **The levels.** A ladder with three rungs: *machine level*, *language level*, *application level*. It holds the 1946 bits and the RAM in S2, the higher-level languages in S3, and the two bridges in S7 (the compiler brings the program down; the interpreter brings the machine up).
3. **The RAM.** The machine from S2 (program, memory, input, output, the control arrow). It returns in S4 for the termination puzzle.

### Running examples (all from the source)
- **The 1946 fragment:** three 20-bit lines that add locations 10 and 11 and store the sum in location 12. "Virtually unintelligible to a human; exactly what the machine understands."
- **Remove adjacent duplicates:** the 16-instruction RAM program turns `1 1 2 2 2 3 1 4 4` into `1 2 3 1 4`. With two richer tests (`= 0` and `M[j] = M[k]`) the same job takes 9 instructions.
- **b² − 4ac:** written in Fortran as `B**2 - 4.0*A*C`, and translated into 8 register instructions.
- **Mariner I:** a guidance program with one missing word; 300 test runs; a congressional hearing.
- **UNIX in C:** the 1973 rewrite and its three unplanned benefits.
- **The spelling checker:** a prototype built in an afternoon from existing tools, and a careful C version years later.
- **The Marseille dialogue:** the first large Prolog program's psychiatrist.
- **eval:** a three-line interpreter for sums and products, run on `3 + 4*5`.

### Pause beats (4 s countdown ring each)
1. **S2.5, Run the machine.** The input is `5 5 7 0`. What does the duplicate-removing RAM program write? *(5 7)*
2. **S4.4, Does it stop?** A 7-line RAM program reads two numbers. What does it write for 17 and 5? What happens for 5 and 0? *(2; it never stops)*
3. **S7.4, Count the calls.** How many times is `eval` called to work out `3 + 4*5`? *(5)*

---

## S0. Cold open (~1.0 min) *[Part I opening; §1 opening; §1.1 Example 1.1]*

**S0.1: Two ways to say it**
- Three lines of 0s and 1s, from a machine designed in 1946. They add two numbers in memory and store the result in a third location.
- Next to them is a formula people have written for centuries: b² − 4ac. The plus sign is about five hundred years old; a symbol for multiplying is about three hundred and fifty.
- In 1957 the same formula could be typed almost as written: `B**2 - 4.0*A*C`. The name Fortran comes from *Formula Translation*.

**S0.2: What a language is**
- A programming language is a notation for specifying, organizing and reasoning about computations.
- Programs range from throwaway prototypes to production tools that are shared and supported, the way writing ranges from notes to sonnets. That range is why there are hundreds of languages.
- The balance appears: convenient for people versus efficient for the machine. Banner: *Convenience comes first. Without it, efficiency is irrelevant.*

**Slides and animation**
- **S0-1 · Two ways to say it.** The three bit-rows feed in from the left as a strip of amber punched tape. Characters step on with `posterize` at a teleprinter's pace, and the tape stops when the third row is complete. The caption fades in under it. Then b² − 4ac fades in, in blue, and `B**2 - 4.0*A*C` slides up beneath it. Thin connector lines join each math piece to its Fortran token (b² ↔ `B**2`, 4ac ↔ `4.0*A*C`), showing that the notation carried over almost unchanged.
- **S0-2 · What a language is.** The balance is introduced. Its beam and pans draw on (`evolvePath`), then two weights drop in on a `spring`: *convenient for people* (blue) and *efficient for the machine* (amber). The beam tips toward people with a damped spring, and the banner *Convenience comes first* lands under the lower pan as the tip settles.

## S1. What a language is for (~1.4 min) *[§1 epigraph and opening; §1.1 opening]*

**S1.1: Seven answers**
- One language designer's list of what a language is: a tool for instructing machines; a means of communication between programmers; a vehicle for high-level designs; a notation for algorithms; a way of expressing relationships between concepts; a tool for experimentation; a means of controlling computerized devices.
- His conclusion: a general-purpose language has to be all of these. The one thing it cannot be, and survive, is a mere collection of neat features. *(On screen: "Bjarne Stroustrup, 1994".)*

**S1.2: Levels**
- Readability has levels, as English text does. Are the words readable? Do the sentences make sense? What are the main ideas? Words, sentences, paragraphs and chapters are levels of structure.
- Machine computations are low level: full of details about the machine's inner workings rather than about what the computation is for.
- **Higher level** means independent of the machine. **General purpose** means usable on a wide range of problems. Fortran was built for numerical computing, Lisp for artificial intelligence, Simula for simulation and Prolog for natural language, yet each spread far beyond its first use.

**Slides and animation**
- **S1-1 · Seven answers.** "A language" sits at the centre. The seven answers fly out one by one along spokes into a ring, each spoke drawing on as its card arrives, so the wheel is complete at the conclusion. An eighth card, *a collection of neat features*, slides toward the ring, finds no spoke, and drops off the bottom of the frame under gravity (`interpolate` with an ease-in).
- **S1-2 · Levels.** A slow pull-back through English: one word fills the screen, then the camera zooms out (`output: 'perceptual-scale'`, so every step feels equal) to its sentence, its paragraph and its page. Each level's label ticks on as it comes into frame. Then a hard cut to the machine side: a list of low-level steps (*add two numbers*, *compare two characters*) at word size, with no larger structure above it. Last, the four language chips (Fortran, Lisp, Simula, Prolog) each send out a fan of thin lines to problem icons beyond their first use.

## S2. Down at the machine (~3.8 min) *[Bibliographic notes; §1.1, Examples 1.1–1.2, Figs. 1.1–1.2; Exercise 1.10, Fig. 1.11]*

**S2.1: Programming before computers**
- Around 1801 a loom was controlled by punched cards: change the cards and you weave a different pattern. One silk portrait took 24,000 cards. *(On screen: "Jacquard loom".)*
- In 1864 a proposed Analytical Engine had two parts: a *store* for the variables and results, and a *mill* where operations happen.
- ENIAC (design started in 1943, finished in 1945) was programmed by moving cables and plugging wires through 8-foot program trays. Even before it was finished, it was understood that the instructions could be stored inside the machine. The 1946 design at Princeton is the one modern computers still resemble, which is why they are said to have a *von Neumann architecture*.

**S2.2: Machine language is unintelligible**
- The three-line fragment again: it adds locations 10 and 11 and stores the result in 12. "While this enumeration is virtually unintelligible to a human, it is exactly what the machine understands." *(On screen: "Herman Goldstine".)*
- English was too verbose, so the team wrote a symbolic, mnemonic notation and translated it into machine code by hand. The move away from machine language had begun.

**S2.3: Assembly makes instructions readable**
- Assembly language puts names and symbols in place of the codes for operations, values and storage locations.
- The model machine is the **RAM**: a memory of numbered locations, each holding one integer; a program of numbered instructions; an input file and an output file.
- Its ten instructions, in four groups:
  - store a number;
  - add or subtract two locations;
  - copy through a location used as an address;
  - read, write, goto, a single conditional goto `if M[j] ≥ 0 then goto i`, and halt.
- Each instruction on its own is easy to read.

**S2.4: …but programs stay convoluted**
- The 16-line program (shown whole). Its job is not obvious: it reads `1 1 2 2 2 3 1 4 4` and writes `1 2 3 1 4`, removing adjacent duplicates.
- How it works:
  - `M[0]` holds 0, `M[1]` the last value written and `M[2]` the next value read.
  - The machine can only test `≥ 0`, so "is this zero?" takes two tests and a subtraction (lines 3–6), and "are these equal?" two subtractions and two tests (lines 9–13).
  - A 0 in the input ends the run.
- **Readability is a property of programs, not of instructions.**

**S2.5: Run the machine** — *pause beat 1*
- **Pause:** the input is `5 5 7 0`. What gets written?
- **Answer:** `5 7`. The first 5 is written; the second 5 equals the last value written, so it is skipped; 7 is written; the 0 halts the machine.

**S2.6: Two better tests**
- Give the machine `if M[j] = 0` and `if M[j] = M[k]`, and the same job takes 9 instructions instead of 16 (the 9-line program, side by side with the 16-line one).
- The richer the notation, the more of the program is about the problem and the less is about the machine.

**Slides and animation**
- **S2-1 · Programming before computers.** One wide timeline (1801 → 1864 → 1943–45 → 1946) at three screens long. The camera dollies along it and stops at each date.
  - **1801:** a punched card slides through the loom's reader. Each hole lifts one warp thread, and the row of lifted threads becomes one woven row underneath. Card holes map to thread over/under, exactly.
  - **1864:** two boxes, *store* and *mill*. A number travels from store to mill and its result travels back.
  - **1943–45:** cables plug into a long program tray.
  - **1946:** the cables retract into the machine's memory as rows of bits, which become the three rows of S0.
- **S2-2 · Machine language is unintelligible.** The three bit-rows fill the screen. The CSS `Lens` (circle, 2.5× zoom) slides across them: looking closer shows only larger 0s and 1s. Then a paper card with "mnemonic" lettering slides in beside them, joined by a pencil-grey arrow labelled *translated by hand*. The fields are never decoded (Appendix A.4).
- **S2-3 · Assembly makes instructions readable.** The RAM assembles from its parts in the order the VO names them:
  - the memory row (cells numbered 0, 1, 2 …);
  - the program box;
  - the input tape and the output tape;
  - the control arrow.

  The ten instruction cards are then dealt face-up and slide into four labelled bins (*store*, *arithmetic*, *indirect*, *control and I/O*), one bin per beat.
- **S2-4 · …but programs stay convoluted.** The 16-line program runs on `1 1 2 2 2 3 1 4 4 0` (accelerating: the first loop at reading speed, the rest fast).
  - The control arrow steps line to line.
  - Every taken `goto` draws an arc in the left margin (`evolvePath`) from its line to its target. The arcs stay, so a tangle builds up in the margin.
  - Memory cells `M[0]`–`M[3]` update as they are written. The input tape advances, and the output tape fills `1 2 3 1 4`.
  - When the run halts, lines 3–6 and 9–13 get a soft highlight with the labels *is it zero?* and *are they equal?*. Each is two subtractions and two tests.
- **S2-5 · Run the machine** *(pause beat 1)*. During the countdown, only the input tape `5 5 7 0` and the empty output tape are shown. For the answer, the tape steps one cell per beat, routed like mail:
  - the first 5 drops onto the output;
  - the second 5 is diverted into a grey *skipped* chute and fades;
  - 7 drops onto the output;
  - 0 lights the *halt* lamp.
- **S2-6 · Two better tests.** The 16-line and 9-line programs stand side by side. Translucent ribbons, Sankey-style, flow from each group of left lines to the right line that does the same job:
  - 1 → 1 and 2 → 2;
  - 3–6 → 3;
  - 7 → 4 and 8 → 5;
  - 9–13 → 6;
  - 14 → 7, 15 → 8 and 16 → 9.

  The two thick ribbons (3–6, 9–13) are the machine bookkeeping, and they are tinted amber.

## S3. Why higher-level languages won (~1.8 min) *[§1.1 "Benefits"; Example 1.3]*

**S3.1: Four benefits**
- Readable, familiar notations. Machine independence, also called **portability**. Libraries of programs to build on. Consistency checks during implementation that catch errors.
- These benefits made Fortran the language of choice for scientific programming almost at once.

**S3.2: An operating system rewritten**
- UNIX was first written in assembly language. In 1973 its kernel was rewritten in C. The benefits, in its designer's words *(on screen: "Dennis Ritchie, 1978")*:
  - **New users and programs:** software "that would never have been written at all" in assembly, by contributors who "do not know, and do not wish to learn, the instruction set of the machine".
  - **Readability:** the C versions are "much more easily understood, repaired, and extended".
  - **Portability**, which was not planned: source code "except for a few modules, identical on each machine".
- The balance tips: whatever a study of the extra space and time showed, it "would not cause us to start writing assembly language".

**Slides and animation**
- **S3-1 · Four benefits.** Four tiles build in a 2×2 grid. On *machine independence*, one blue program card is stamped three times onto three different machine silhouettes (different shapes and panels). Each stamp is a quick press-and-lift, and the card arrives on each machine unchanged.
- **S3-2 · An operating system rewritten.** A tall wall of dense amber code bars, stylized and labelled *assembly*, with no real code shown. A horizontal scanner line sweeps down it, and behind the line the wall is re-set as a shorter, airier column of blue bars labelled *C*. The three benefit cards then appear one per beat, each with its quote. On the last quote, the balance from S0 returns at the side: a weight *space and time* drops onto the machine pan, the beam dips a little, and it springs back toward people.

## S4. Problems of scale (~3.4 min) *[§1.2, Fig. 1.3; Exercise 1.9]*

**S4.1: Any one change is easy**
- Any single change is easy to make, and any isolated fragment can be checked whole. In a large program, a change ripples outward and can plant a bug in some forgotten corner.
- Languages help in two ways. Compact, readable notations mean fewer errors. For large programs, they let a computation be understood one piece at a time.

**S4.2: A missing *not***
- On 22 July 1962, the rocket carrying Mariner I, an uncrewed probe bound for Venus, was destroyed about 290 seconds after launch.
- The rule the ground computer was meant to follow: *if not in radar contact with the rocket, then do not correct its flight path*. The *not* was missing. When contact was lost, the computer kept steering blind, the rocket wobbled off course, and it was destroyed before it could endanger anyone.
- The same program had flown four lunar launches without fault. *(See Appendix A.1 for how this account compares with NASA's.)*

**S4.3: The hearing**
- A few lines from the House committee hearing of 31 July 1962, with speakers named only by role (a NASA official; a member of Congress):
  - "Does NASA check to see that the computers are correctly programmed?"
  - "This is a minute detail of the program…"
  - "There were 300 runs made of this program."
  - "We know of one error, but we do not know if there were others."
- The committee's questions point to two standard checks:
  - **Code inspection:** someone else reads the program line by line.
  - **Program testing:** run it on sample inputs.
- Both work with any language, and both are incomplete. Inspectors must imagine what the program will do, and testers must foresee every use. Nobody tested for the loss of radar contact.

**S4.4: Does it stop?** — *pause beat 2*
- A 7-line RAM program: read two numbers; subtract the second from the first while the result stays ≥ 0; add the second back once; write the result.
- **Pause:** what does it write for 17 and 5? What happens for 5 and 0?
- **Answer:** for 17 and 5 it writes 2, the remainder. For 5 and 0 it never stops, because subtracting 0 never makes the number negative. It stops exactly when the second number is positive, or the first is smaller than the second. A test suite of ordinary divisions would pass every time.

**S4.5: Organizing complexity**
- "Program testing can be used to show the presence of bugs, but never to show their absence." *(On screen: "Edsger Dijkstra, 1972".)*
- The only hope is to design a program so that its correctness can be understood from its structure. "The art of programming is the art of organising complexity."
- Banner: *a role for programming languages is to provide ways of organizing computations.*

**Slides and animation**
- **S4-1 · Any one change is easy.** A large program is drawn as a field of about 80 small tiles joined by thin dependency lines. One tile flips to a new colour (*one change*). A pulse travels outward along the lines, tile to tile, attenuating as it goes, and arrives at a far corner tile, which turns red: the forgotten corner. Then the field regroups (`spring`) into four labelled blocks with few lines between them: *understood one piece at a time*.
- **S4-2 · A missing *not*.** The guidance rule appears in words, *if not in radar contact … do not correct*, with the missing piece as a dashed empty slot. Wording follows the Appendix A.1 decision. Then a stylized flight plot (labelled *illustration*, not telemetry):
  - the planned path draws on as a straight line;
  - a band marked *contact lost* starts;
  - the flown path, drawn with `evolvePath`, departs into a widening wobble;
  - a clock in the corner counts up to about five minutes, and a red *destroyed* marker lands at the end of the path.
- **S4-3 · The hearing.** A typed transcript page; each of the four quotes gets a yellow highlighter sweep as it is read. Then a disc of *all inputs*. *Code inspection* (an eye) lights one region and *program testing* (300 small dots, one per run) lights another. A wedge stays dark, and its label fades in: *loss of radar contact*.
- **S4-4 · Does it stop?** *(pause beat 2)* The 7-line program and two input chips.
  - **17 and 5:** a bar 17 units long. A 5-unit knife cuts pieces off, one per pass, until the remainder goes below zero. One piece is added back, leaving 2, which drops onto the output.
  - **5 and 0:** the knife's width is 0. It cuts and cuts, and a pass counter beside it spins up (10, 100, 1,000 …) under `<CameraMotionBlur>` while the bar never changes. The counter is still spinning when the VO moves on.
- **S4-5 · Organizing complexity.** *(Callback to S2-4.)* The margin's tangle of goto arcs returns. As the quote is read, the arcs straighten (`interpolatePath`) into three stacked, nested boxes labelled *piece 1–3*. Each piece gets a green check when it is understood on its own. The banner fades in under them.

## S5. Four ways of thinking (~4.2 min) *[§1.3, Figs. 1.4–1.7]*

**S5.1: Families of languages**
- New languages are not introduced lightly. A language takes on a life of its own as people learn it and build up programs in it, and introducing one costs design, implementation, teaching and support.
- The family tree, 1955 to 1995 (shown whole, then by family). Most of its languages are evolutionary successors of earlier ones. A few introduced a new **paradigm**: Fortran, Lisp, Simula, Prolog.
- Members of a family differ in taste more than in substance. Learn one, and the next one comes more easily.

**S5.2: Imperative: a sequence of actions**
- Fortran's two ingredients were familiar notation and efficiency. Efficiency mattered because in the 1950s most people expected translated programs to be slower and longer than hand-written machine code.
- It was designed for one computer, the IBM 704, yet its mathematical notation made it largely machine independent.
- A crowd of similar languages followed, and Algol 60 was the attempt at a common one, meant also for publishing algorithms. It dominated the 1960s and was "admired more widely than it was adopted".
- Pascal was a teaching language close to Algol 60. C was created in 1972 for the software around UNIX: a rich set of operators, terse syntax and efficient access to the machine.

**S5.3: Functional: lists, recursion, functions**
- Lisp (1958, for artificial intelligence; the name comes from *List Processor*). A list: `(shakespeare wrote (the tempest))` has three elements, and the last of them is itself a list.
- Lisp borrowed list primitives from FLPL, a Fortran extension, and was designed partly because FLPL had no recursion and no conditionals inside expressions. Mathematical elegance came later.
- Functional programming is more than Lisp:
  - ISWIM, never implemented, freed the ideas from Lisp's parentheses and lists.
  - ML descends from ISWIM. Its originator wrote that it "is not meant to be *the* functional language".
  - Scheme (1975) is a spare, clean Lisp for teaching and research.
  - The dialects multiplied until Common Lisp (by 1984) unified them; CLOS added objects.

**S5.4: Object-oriented: classes of objects**
- Simula (1961–1967) began as a language for simulation. A traffic simulation has many cars and many trucks, and they are all vehicles. Sorting objects into classes and subclasses is the core idea.
- Two descendants from different traditions:
  - C++ brought objects to C and kept C's efficiency.
  - Smalltalk was built as part of a personal computing environment. It is an interactive system with a graphical interface, and Lisp influenced its design.

**S5.5: Logic: facts, rules and questions**
- Prolog (1972, Marseille; from *programmation en logique*) was built for natural language processing in French. Its first large program held dialogues like this:
  - *Every psychiatrist is a person. Every person he analyzes is sick. Jacques is a psychiatrist in Marseille.*
  - *Is Jacques a person? Where is Jacques? Is Jacques sick?*
- Prolog answers by a specialized form of logical reasoning. It has since been used for databases and expert systems, and its programs have the brevity of logic.

**Slides and animation**
- **S5-1 · Families of languages.** The family tree, 1955–1995, grows in time order. A year counter at the left edge scrubs from 1955 to 1995, and each language's node pops in at its year as its influence arrows draw down to it (`evolvePath`). The dotted *borrowed an idea* lines draw last. Then Fortran, Lisp, Simula and Prolog each take a soft `glow` as the VO names them as new paradigms; this is the video's only glow. The tree then dims to four colour-coded branches.
- **S5-2 · Imperative.** The Fortran card carries an *IBM 704* sticker. As the VO says "largely machine independent", the sticker peels off from one corner (CSS 3D `rotate3d` around the corner, the video's only 3D) and reveals *machine independent* printed underneath. Algol 60, Pascal and C then slide in from the gold branch as a short row. Algol 60's card has a small two-bar caption, *admired* and *adopted*, with no numbers.
- **S5-3 · Functional.** `(shakespeare wrote (the tempest))` is set in mono. Its parentheses turn into box edges (`interpolatePath`): the outer pair becomes a box with three cells, the third cell opens into a nested box holding *the* and *tempest*, and an arrow links them. The ISWIM → ML, Scheme and Common Lisp → CLOS chips then sprout from the teal branch, one per beat.
- **S5-4 · Object-oriented.** A road strip: cars and trucks drive across under `<Trail>`, which leaves short stepped ghosts and reads as a simulation running; this is the video's only trail. Then the traffic freezes. Each vehicle lifts out and flies into a class tree that draws in above: *vehicles* on top, *cars* and *trucks* below. Last, two descendant cards: C++, where a *C* badge and an *objects* badge slide together and merge, and Smalltalk, which shows a small window frame and an *influenced by Lisp* tag.
- **S5-5 · Logic.** The three facts appear as cards on the left, and the three questions as cards on the right.
  - *Is Jacques a person?* An inference line draws from *Jacques is a psychiatrist* through *every psychiatrist is a person* to the question, which gets a green *yes*.
  - *Where is Jacques?* A line draws from the fact to *Marseille*.
  - *Is Jacques sick?* No line is drawn and no answer is shown (Appendix A.12).

## S6. Choosing a language (~1.2 min) *[§1.3 "Choice of Language", Example 1.4]*

**S6.1: An afternoon, then years**
- The choice depends partly on the job and partly on external factors: availability, support and training.
- A spelling checker built in an afternoon from existing tools, in four steps: make a list of the words in the document; sort the list; remove duplicates; report each word that is not in a dictionary.
- Given *"deu to a programing error"*, it reports `deu, programing`.
- Because a prototype is cheap, ideas get tried. Names like *Pascal* are reported alongside real misspellings, and experiments showed it works better to ignore technical terms.
- Years later, once it was popular, a careful C version squeezed a dictionary into the machine's memory to make checking faster. Two goals, two languages.

**Slides and animation**
- **S6-1 · An afternoon, then years.** Four boxes in a row form the pipeline.
  - The sentence *deu to a programing error* enters the first box and comes out as separate word tokens.
  - The second box sorts them: each token slides to its new position (FLIP), giving `a deu error programing to`.
  - The third box passes them through unchanged, with a tick: *no duplicates here*.
  - The fourth box is a sieve: known words fall through, and `deu` and `programing` are caught, in red.
  - Then a stray `Pascal` token enters and is caught too, in amber: *a name, not a misspelling*.
  - On "years later", a dictionary card compresses (`scaleX`, `scaleY`) into a small amber memory block labelled *C version*.

## S7. Bridging the gap (~3.6 min) *[§1.4, Figs. 1.8–1.10, Examples 1.5–1.6]*

**S7.1: Down or up**
- A readable program cannot run directly on a machine. There are two bridges:
  - a **compiler** brings the language down to the machine;
  - an **interpreter** brings the machine up to the language.
- The ladder of levels (S2): the source program at language level, compiled to target code at machine level; or the program sitting on an interpreter that sits on the machine.
- Which bridge a language expects quietly shapes how it is designed.

**S7.2: Compilation**
- A source program goes through the compiler at **translation time**. The target code runs later, at **run time**, on its input.
- `B**2 - 4.0*A*C` becomes eight instructions of the form `a := b + c`: `R1 := B`, `R1 := R1 * R1`, `R2 := 4.0`, `R3 := A`, `R2 := R2 * R3`, `R3 := C`, `R2 := R2 * R3`, `R1 := R1 - R2`. At the end, R1 holds the value.
- What runs is the target code, not the Fortran text.

**S7.3: Interpretation**
- An interpreter takes the program and its input together, scans the program, and carries out each operation as it reaches it.
- The interpreter for expressions, in three lines:
  - a constant *i* has the value *i*;
  - for a sum *E₁ + E₂*, evaluate both sides and add;
  - for a product, evaluate both sides and multiply.
- `3 + 4*5` is a sum of 3 and `4*5`; `4*5` is a product of 4 and 5. It looks like a toy, but evaluating a program by examining its structure generalizes well.

**S7.4: Count the calls** — *pause beat 3*
- **Pause:** how many times is `eval` called to work out `3 + 4*5`?
- **Answer:** 5. Once for the whole sum, once each for 3 and `4*5`, and once each for 4 and 5. The value is 23. Reach that expression again and all five calls happen again.

**S7.5: Static and dynamic**
- A **static** property is evident from the program text; a **dynamic** one only from running it. A compiler makes all its decisions from the text, at translation time, so compiled languages lean toward static properties. Interpreters can work with dynamic ones.
- **Compilation can be more efficient.** It can be an order of magnitude faster than interpretation of the same language. Its costs are the time to compile, and target code that is usually slower and larger than careful hand-written machine code. An interpreter re-examines `3 + 4*5` every time it gets there.
- **Interpretation can be more flexible.** A program can be changed on the fly, and an error can be pinpointed in the source text. A compiled program is fixed before it runs.
- These are the pure cases; in practice an implementation can combine the two.

**Slides and animation**
- **S7-1 · Down or up.** The ladder of levels is drawn as a building with three floors. Two lifts move at the same time:
  - on the left, the blue source card rides down from *language level* to *machine level* and turns amber on the way (*compiler*);
  - on the right, the *machine* platform rises from the ground floor to *language level*, carrying an *interpreter* slab, and the program card sits on top of it.
- **S7-2 · Compilation.** A dotted line divides the frame into *translation time* (top) and *run time* (bottom). `B**2 - 4.0*A*C` enters the compiler box from the left and is pressed through like an extruder. The eight instructions come out of the bottom one at a time and cross the dotted line. A small register panel (R1–R3) then runs them with example values (B = 3, A = 1, C = 2, labelled *for example*): 3, 9, 4.0, 1, 4.0, 2, 8.0, 1.0. Meanwhile the Fortran card above the line greys out: *what runs is the target code*.
- **S7-3 · Interpretation.** The tree for `3 + 4*5` builds: `+` at the root, `3` on the left, `*` on the right with `4` and `5`. A highlight descends the tree as eval visits each node. Values float back up the edges: 4 and 5 meet at `*` and become 20, and 3 and 20 meet at `+` and become 23.
- **S7-4 · Count the calls** *(pause beat 3)*. For the answer, the tree replays without values. Each node visited adds a tally stroke in the corner (5 strokes, the fifth crossing the first four). On "reach that expression again", the replay runs once more at double speed and five more strokes appear.
- **S7-5 · Static and dynamic.** Two programs run on a loop side by side: the interpreted `3 + 4*5` (left) and its compiled target code (right). The left panel sits under `thermalVision`, the video's only use of that effect, and warms each time the interpreter re-reads the expression. The compiled panel stays cool. The two comparison cards then build below, one per beat:
  - *more efficient, up to an order of magnitude*, with its two costs;
  - *more flexible*: one line of the running source is changed on the fly, and an error is underlined in place.

## S8. Close (~0.8 min) *[§1 opening; Bibliographic notes (Hoare)]*

**S8.1: Recap**
- Three cards:
  - **Notation:** from bits to assembly to formulas, readability belongs to programs.
  - **Scale:** a missing *not*, 300 passing runs, structure as the defence.
  - **Two bridges:** compiled down for speed, interpreted up for flexibility.
- One language designer's criteria for good design *(on screen: "C. A. R. Hoare, 1973")*: simplicity, security, fast translation, efficient target code, readability.

**S8.2: Title card**
- The balance from S0 settles, with the people pan down. *Convenience first.*

**Slides and animation**
- **S8-1 · Recap.** Three recap cards, each holding a miniature live replay of its section's key image:
  - the punched tape becoming `B**2 - 4.0*A*C` (S0-1);
  - the empty slot and the wobbling path (S4-2);
  - the two lifts (S7-1).

  Hoare's five criteria then tick on below as a checklist.
- **S8-2 · Title card.** The balance from S0 returns at full size. Its beam settles to rest toward people. *Convenience first* is set word by word, and the word *first* comes to rest on the people pan.

---

## Storyboard notes (2026-12-08)

- **Built:** 30 scenes, S0001 to S0802, in `video/` (Remotion). The storyboard page is at `storyboard/index.html`. Timing is estimated from the script (about 21 min) until narration exists.
- **Mariner I:** uses the recommended accurate wording (Appendix A.1): one missing symbol, a bar over a single letter meaning *smooth this data*, and "about five minutes". It does not use the source's missing *not*. This is reversible if the source's version is preferred.
- **Accuracy fix:**
  - S2.4 originally said both tests take two subtractions each.
  - Testing for zero takes two tests and one subtraction (lines 3–5).
  - Testing for equality takes two subtractions and two tests (lines 9–13).
- **The spoken script drops the misspelled words.** "Deu" and "programing" are shown on screen only.
- **The four-lunar-launches claim is left out.** Not confirmed against NASA's account.
- **Family tree** (S0501):
  - It is drawn from the source's figure, with selected links only; on screen it says "selected links".
  - Mesa, Modula 3, Distributed Processes, Zeta Lisp and Gofer are omitted to keep it legible.
- **Kit fix:** `useS` now times animations at a fixed 30 fps. Stills run at 1 fps, so before the fix every timed sweep showed as already finished in the storyboard. The rendered video was not affected.

## Appendix A: Facts to confirm or decide before building

1. **Mariner I.**
   - **The source's account:** a missing *not* in "if not in radar contact … do not correct its flight path"; destroyed 290 s after launch.
   - **NASA's history office:** a missing *overbar* on a symbol in a hand-written guidance equation (R̄, the smoothed value, written as R), which made the program use raw data. It acted together with a ground-link problem with the Atlas booster's antenna. The destruct command came at T+294.5 s. NASA notes the popular "missing hyphen" version is wrong ([NASA, "60 Years Ago: Mariner 1"](https://www.nasa.gov/history/60-years-ago-mariner-1-launch-attempt-to-venus/); [NASA mission page](https://science.nasa.gov/mission/mariner-1); [Fast Company](https://www.fastcompany.com/90365077/the-most-expensive-hyphen-in-history)).
   - **Recommendation:** keep the source's lesson but make the VO accurate: "one missing symbol in the guidance program, a bar over a single letter that meant *smooth this data*", and say "about five minutes" instead of "290 seconds". Label the *if not in radar contact* rule on screen as "the effect, in words".
   - **Decision needed:** this account, or the source's *not* as written.
2. **"National Aeronautics and Space Agency."** The source's caption to the hearing excerpt has this; the name is Administration. On screen, use "NASA" only.
3. **The RAM program needs a 0 to stop.** The source's example input `1 1 2 2 2 3 1 4 4` has no terminator. Lines 3–6 halt on a 0, so S2.4 says so and the pause input ends in 0. Checked by simulating both RAM programs: each gives `1 2 3 1 4` (with a trailing 0) and `5 7` for `5 5 7 0`.
4. **The 1946 bit fragment is not decoded on screen.** The source gives the three lines and their meaning, but not the instruction format. Show the bits and the meaning, never a field-by-field breakdown.
5. **Pause 2 answer.**
   - The source asks the termination question but gives no answer.
   - Simulated results: it stops iff the second number is positive or the first is smaller than the second. With a positive second number and a first number ≥ 0, it writes the remainder (17, 5 → 2; 15, 5 → 0).
   - Cases checked: (5, 0) and (5, −2) loop. (−4, 3), (−4, −2), (−4, 0) and (3, 7) write the first number.
6. **Pause 3 answer.** 5 calls and the value 23, checked by running a direct encoding of the source's `eval`.
7. **Fortran's eight instructions** were read from the page image and checked: they compute B·B − 4.0·A·C into R1.
8. **The spelling checker's tools are not named** in the source. The four steps stay as boxes. Do not add `tr | sort | uniq | comm` unless it is confirmed and wanted; it would go beyond the source.
9. **Dated claims.** The family tree stops at 1995. These stay out of the VO: "Pascal and C continue to be popular"; "C is available on a wide range of machines" (true, but put in the past); "C++ and Smalltalk are popular".
10. **People named on screen only** (with a year): Stroustrup, Goldstine, Ritchie, Dijkstra, Hoare. Also on the tree or language cards: Jacquard, Babbage, Eckert & Mauchly, von Neumann, Backus, Wirth, McCarthy, Landin, Milner, Steele & Sussman, Nygaard & Dahl, Colmerauer & Roussel. The VO uses roles ("one language designer", "its designer"), never personal names, except the *von Neumann architecture* term. Hearing speakers are given by role only.
11. **"Symbol for multiplying about 350 years old"** comes from the source's "seventeenth century" and is approximate. The VO can just say "centuries old" for both symbols.
12. **The Marseille dialogue** is quoted as the source gives it, a 1972 example. The source gives no answers. S5-5 shows only the two that follow directly from the stated facts (*person: yes*, *where: Marseille*) and leaves *Is Jacques sick?* open, since it depends on whom he analyzes.
13. **Illustrations in the animations, not from the source.** Each is labelled on screen as an illustration:
    - the stylized assembly and C code bars (S3-2);
    - the dependency field (S4-1);
    - the Mariner flight plot (S4-2); it is not telemetry;
    - the input disc (S4-3);
    - the example register values B = 3, A = 1, C = 2 (S7-2);
    - the thermal "warming" as a picture of repeated work (S7-5);
    - the three machine silhouettes (S3-1).

    The RAM runs (S2-4, S2-5, S4-4) and the eval tree (S7-3, S7-4) are exact and were checked by simulation.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| `:=` | gets | "gets" |
| `M[1]` | M of one | "M of one" |
| `B**2` | B squared | "B squared" |
| Algol | AL-gol | Algol |
| Simula | SIM-yoo-luh | Simula |
| ISWIM | IZ-wim | Iswim |
| CLOS | SEE-loss | See-loss |
| FLPL | F-L-P-L | F L P L |
| Prolog | PRO-log | Prolog |
| ENIAC | EE-nee-ak | Eeniac |
| UNIX | YOO-nix | Unix |
| C++ | C plus plus | C plus plus |
| Jacquard | zhah-KAR | Zhakar |
| *programmation en logique* | not voiced | on screen only |
| eval | ee-VAL | eval |

## Appendix C: Build plan

Pipeline still to be decided (Appendix D). By default the Remotion pipeline of *Never Twice*:
- the project in `products/convenience-first/video/`, copied from `products/never-twice/video/`;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, then storyboard stills, then narration (v2 experiments, v4 final), STT check, render, meta and thumbnail;
- a deck page, a viewer entry (`viewer/catalog.py`) and a `VIDEO_INDEX.md` row.

Next step: the storyboard (script as data, scenes, stills), built from these beats and the slide animations.

## Appendix D: Decisions

- **Title.** *Convenience First* is a working title, taken from the source's thesis. Alternatives: *A Missing Not*, *Down or Up*, *Notations for Computing*.
- **Pipeline.** Remotion (MP4 for YouTube), as for the last two videos, or reveal.js plus `tools/deck-export`.
- **Mariner I wording.** See Appendix A.1.
- **Exercises 1.1–1.8** (describe programs, multiplication by addition, complex numbers, floating point from integer pairs, the Rambler extension) are not used. Exercises 1.9 and 1.10 are used as pause beat 2 and S2.6. A later worked-problems video could cover the rest.
- **Length.** S5 is the densest section. If time is short, cut S5.3's dialect list (MacLisp, InterLisp, Zeta Lisp) first, then S2.1's history.

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Part I opening (Fortran, formulas, families) | S0.1, S5.1 |
| Ch. 1 epigraph and opening (notations, convenience vs efficiency) | S0.2, S1.1 |
| §1.1 levels, higher level, general purpose | S1.2 |
| §1.1 Example 1.1 (1946 fragment, Goldstine) | S0.1, S2.2 |
| §1.1 Example 1.2, Figs. 1.1–1.2 (the RAM) | S2.3–S2.5 |
| §1.1 Benefits; Example 1.3 (UNIX in C) | S3.1–S3.2 |
| §1.2 scale, Mariner I, Fig. 1.3, inspection and testing, Dijkstra | S4.1–S4.3, S4.5 |
| §1.3 paradigms, Figs. 1.4–1.7 | S5.1–S5.5 |
| §1.3 Choice of Language, Example 1.4 | S6.1 |
| §1.4 Figs. 1.8–1.10, Examples 1.5–1.6, comparison | S7.1–S7.5 |
| Exercise 1.9 | S4.4 (pause 2) |
| Exercise 1.10, Fig. 1.11 | S2.6 |
| Exercises 1.1–1.8 | not used (Appendix D) |
| Bibliographic notes: Jacquard, Babbage, ENIAC, EDVAC, von Neumann | S2.1 |
| Bibliographic notes: Hoare's criteria | S8.1 |
| Bibliographic notes: RAM origin, spelling-checker authors, reading list | not used |
