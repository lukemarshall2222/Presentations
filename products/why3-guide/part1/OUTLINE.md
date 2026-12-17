# First Proof *(working title)*
### What Why3 is, how to get it, and a first proof: three tiny goals in the graphical tool and on the command line, what a session remembers, and what a prover's answer means

*An outline for a presentation of the opening of `material/Why3-docs.pdf`, the Why3 1.9.0 manual: the foreword, "Getting Started", installation and provers (lightly), and the opening of the tools reference (the command map, `config` and `prove`). PDF pp. 5–12, 30–34, 36–43. Part 1 of the Why3 guide series (`products/why3-guide/BRIEF.md`).*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, eleven_multilingual_v2 for experiments and eleven_v4 for the final.

- **It is standalone.** It never says "the manual", "the documentation", "this chapter", a section, figure or page number, and never refers to another video. It names no people (no acknowledgements, no contributors) and no publications. It makes no promise of later videos.
- **Review only.** Why3 is not installed and is not run. Every tool output on screen is copied from the source and labelled *example output*. The truth of the three goals, the split, the replay tally and the goal-selection quiz are checked by `check/part1-goals.py` (14 checks pass).
- **Dated versions are shown as dated.** The source's own screenshots show Alt-Ergo 2.3.3 and Coq 8.16.1, while its command-line listing shows Alt-Ergo 1.30, CVC4 1.5 and Coq 8.6. On screen every version number sits inside an *example output* frame, and the narration never says a version.
- **Short gaps between scenes:** about 0.6 s, no end holds. Three pause beats (S2-3, S4-1, S5-4), each with the 4-second countdown ring.
- **One animation per slide, written under its beat (*Animation, slide Sx-y*), and no device twice.** Each animation shows what the narration is on: one moving idea per slide, moving only while the narration is on it. During a countdown only the question and its figures show, and nothing moves.
- **The world is a dispatch office, used lightly.** Why3 sits between your file and outside experts, the provers, each of which speaks its own language. It packs each goal into a task, sends it, and files the verdict. The metaphor appears only where it shows a mechanism: the provers as outside desks (S1-1), the session as the office's daybook (S4-2), the command line as a counter with no daybook (S5-3).
- **Recurring elements:**
  - **The goal-status chip** (series-wide): green check = proved (#4fb37a); amber question mark = unknown or obsolete (#e0a84a); red cross = invalid; grey clock = timeout. Introduced as a key in S0-2. In this part only green and amber appear on goals, and red and grey appear only in the answer vocabulary (S6-2).
  - **The window schematic**: a flat redrawing of the graphical tool (tree view left, source and Task tabs top right, messages bottom), labelled *schematic of the Why3 window*. It is built in S3-1 and reused in S3-2 to S4-4. It is drawn from the source's screenshots, never a pixel copy.
  - **`hello_proof.why`**: the three-goal file on a code panel, the same layout throughout.
  - The countdown ring.
- **Heavy effects, each used once and for one meaning:**

  | Effect | Slide | Meaning |
  |---|---|---|
  | `whiteBalance` | S1-3 | three ways to install: the same Why3 in three packagings, so only the colour temperature of the crate changes |
  | `lightLeak` | S3-2 | the first proofs come back: warm light leaks across the tree as G1 and G3 turn green |
  | `noiseDisplacement` | S3-4 | an invalid claim can't be made to stand: the generated `Theorem G2 : False.` ripples and won't settle |
  | `emboss` | S4-2 | the session database: each proof attempt pressed into the daybook's page in relief, so it lasts |
  | `venetianBlinds` | S4-4 | cleaning: the failed attempts that have a proved sibling close away behind slats, for good |
  | `xyTranslate` | S6-1 | one long travel across the prove pipeline drawn as a single wide dispatch form |

  All six are among the least used in the ledger (10 uses each), and none is used by another part of this series (their sets are allotted in the brief).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 13 min: 8 sections, 25 beats, about 9,950 characters of narration at about 13.5 characters a second (≈ 12:17), plus three 4 s pauses and about 0.6 s between scenes. |
| **Assumed audience** | A programmer who has written tests and has heard the words "formal verification" and "theorem prover", but has never used one. Comfortable with logic symbols for and, or, implies, for all. No OCaml needed. |
| **Thesis** | Why3 doesn't prove things itself: it turns what you write into tasks, sends them to outside provers, and keeps a record of every attempt, so a proof can be rechecked after every change. |
| **One-line answer** | Write goals, run `why3 config` once, then prove, split, edit, and replay. |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **Why3**: a platform for deductive program verification.
- **WhyML**: Why3's language for specifications and programs.
- **Prover**: an outside tool that decides goals. **Automatic** provers (SMT solvers such as Alt-Ergo, Z3, CVC5) answer by themselves; **interactive** ones (proof assistants such as Coq, now Rocq) need a person to write the proof.
- **Theory**: a named group of declarations. **Goal**: a claim to be proved.
- **Verification condition (VC)**: a goal Why3 generates from a program.
- **Task**: one goal plus the context it may use, as sent to a prover.
- **Transformation**: a rewrite of a goal into other goals, such as splitting.
- **Session**: Why3's record of every proof attempt, kept in a file next to yours.
- **Obsolete**: a recorded result whose goal has changed since.
- **Replay**: rerunning recorded attempts to see whether anything changed.
- **Driver**: the per-prover translator from a task to that prover's input language.

### Notation on screen
- WhyML in JetBrains Mono, keywords teal, goal names gold, exactly as the source writes it: `->`, `/\`, `\/`, `forall x:int.`.
- Shell commands start with `$` on a dark terminal strip. Output under them is dimmer, in a frame tagged *example output*.
- In prose captions: ⇒, ∧, ∨, ≥.

---

## S0. Opening

### S0-1 · One claim, every integer
**VO:** Here is a claim: for every integer x, x times x is at least zero. You could test it. Try minus three, zero, seven, a million. Every test passes. But tests only visit the numbers you thought of. A proof covers every integer at once. This video is about a tool that gets proofs done for you: Why3.

*Animation, slide S0-1 · One claim, every integer*
- **The device: brackets closing round the whole number line.** The claim sets at the top in mono: `forall x:int. x * x >= 0`. Below it, a number line runs off both edges of the screen.
- On "minus three", "zero", "seven", "a million", a small test pin drops onto each point, and each pin's head shows the square (9, 0, 49, 10¹²) with a tiny tick. The line between the pins stays dim and unvisited, and the dimness thickens toward both edges.
- On "every integer at once" two large square brackets swing in from off-screen and close round the entire line. The whole line lights evenly, and the pins become irrelevant and fade.
- On "Why3" the brackets shrink into the Why3 wordmark, top left.

### S0-2 · Title: First Proof
**VO:** We'll see what Why3 is and how to install it, then prove three tiny goals: once in its graphical tool and once on the command line. Along the way: what a session remembers when you change your file, and what a prover's answer actually means.

*Animation, slide S0-2 · Title*
- **The device: a key of four chips that will label everything after.** The title *First Proof* sets centre. On "prove three tiny goals" three blank chip outlines appear beneath it.
- On "session remembers" the four-chip key sets in a small legend at the bottom right, one chip per word: green check *proved*, amber question mark *unknown / obsolete*, red cross *invalid*, grey clock *timeout*. The legend stays on screen through S0-2 and then docks into the corner as the series key.

---

## S1. What Why3 is

### S1-1 · A platform, not a prover
**VO:** Why3 is a platform for deductive program verification. You write in its language, WhyML, which holds both specifications and programs. From your programs, Why3 generates verification conditions: goals that must hold for the code to be correct. Then it hands each goal to outside provers. Some are automatic, like the SMT solvers Alt-Ergo, Z3 and CVC5. Others are interactive proof assistants, like Coq, now called Rocq, where you write the proof yourself. Why3 also ships a standard library: logical theories for integer and real arithmetic, Booleans, sets and maps, and data structures for programs, such as arrays, queues and hash tables.

*Animation, slide S1-1 · A platform, not a prover*
- **The device: a dispatch desk with outside expert desks.** Left: a document labelled *your .mlw file*. Centre: a desk labelled *Why3*. Right, across a gap: four separate small desks, each with its own sign, *Alt-Ergo*, *Z3*, *CVC5* (automatic, in one row) and *Coq (now Rocq)* (interactive, set apart, with a pen on it).
- On "verification conditions" three sealed slips rise out of the document onto the Why3 desk, each marked *goal*.
- On "hands each goal" one slip slides across the gap to the Alt-Ergo desk; the gap is emphasised (dashed border: *outside Why3*).
- On "standard library" a low shelf draws under the Why3 desk with two groups of spines: *logic*: int, real, bool, set, map; *programs*: array, queue, hash table.

### S1-2 · Two more jobs
**VO:** Two more jobs make it a platform. Once a WhyML program is proved, Why3 can extract it into OCaml code that is correct by construction. And other verifiers use WhyML as their middle language: tools for C, Java, Rust and Ada translate their programs into WhyML and let Why3 do the proving. Why3 is free and open source, a complete rewrite of an earlier platform called Why, and it can also be used as an OCaml library.

*Animation, slide S1-2 · Two more jobs*
- **The device: four tributaries running into one river, and one outflow.** The WhyML document from S1-1 becomes a wide river channel in the middle of the screen.
- On "extract" a single outflow channel runs right from it to a box labelled *OCaml*, with a small green check on the box: *correct by construction*.
- On "middle language" four streams flow in from the left, each labelled at its source: *C*, *Java*, *Rust*, *Ada*. Each stream's colour blends into the river where it joins.
- On "free and open source" a small caption sets: *open source (GNU LGPL 2.1) · opam and Debian packages · a rewrite of the earlier Why platform · usable as an OCaml library*.

### S1-3 · Getting it
**VO:** The simplest route is opam, the OCaml package manager: opam install why3, plus why3-ide for the graphical tool, and why3-coq if you'll use Coq. There's also a Docker image with Why3 and a few provers, which can even serve the graphical tool to your browser. Or build from source, with configure, make and make install. Whichever route you take, the provers are separate programs that you install yourself. Alt-Ergo, for one, also comes through opam.

*Animation, slide S1-3 · Getting it*
- **The device: three shipping crates with the same contents. `whiteBalance`, the video's only one.** Three crates stand in a row, each stencilled with its route:
  - *opam*: `opam install why3` · `why3-ide` · `why3-coq`;
  - *Docker*: `docker pull …why3:1.9.0` · *browser mode: WHY3IDE=web, port 8080*;
  - *source*: `./configure` · `make` · `make install`.
- As the narration reaches each crate, its lid lifts, and the same Why3 wordmark sits inside each one. The `whiteBalance` grade shifts per crate, cool, neutral, then warm, to say: same thing, different packaging.
- On "separate programs" the prover desks from S1-1 appear outside all three crates, behind a dotted line labelled *installed separately*. On "Alt-Ergo, for one" a small arrow runs from the opam crate to the Alt-Ergo desk.

---

## S2. A first file

### S2-1 · Three goals
**VO:** Here is a first Why3 file, hello underscore proof dot why. Every declaration lives inside a theory, here called HelloProof. It holds three goals. G1 just says true. G2 says that true implies false, and that true or false. G3 says that every integer squared is at least zero. For that one we need integer arithmetic, so before G3 a use line brings in the theory int dot Int from the standard library.

*Animation, slide S2-1 · Three goals*
- **The device: name tags hung on each goal, and a library book fetched to its place.** The `hello_proof.why` panel (recurring) types itself in:
  ```
  theory HelloProof
    goal G1: true
    goal G2: (true -> false) /\ (true \/ false)
    use int.Int
    goal G3: forall x:int. x * x >= 0
  end
  ```
- On "theory" the `theory … end` pair outlines as a frame round the rest, captioned *every declaration lives in a theory*.
- On "G1", "G2", "G3" a gold tag on a string swings from each goal's name.
- On "int dot Int" a spine labelled *int* slides off the library shelf (callback S1-1) and settles into the `use int.Int` line, which lights teal. A thin line connects it to the `*` and `>=` of G3.

### S2-2 · Before anything: why3 config
**VO:** Before running anything, Why3 must find your provers. Run why3 config. It scans your PATH for the provers it knows and writes what it finds into your configuration file. Run it again whenever you install a prover or a new version of one. To see what it found, ask for why3 config list-provers. The first word on each line is the prover's identifier, the name you'll use to call it.

*Animation, slide S2-2 · why3 config*
- **The device: a radar sweep over the PATH.** A terminal strip types `$ why3 config`. Below, a fan of folders laid out as a half-disc: `/usr/bin`, `/usr/local/bin`, `~/.opam/default/bin` (*illustration*). A sweep arm turns across them. Where it passes a prover's executable, that file pings and lights. Unknown files stay dark.
- On "configuration file" the pings fly into a card labelled *why3.conf*.
- On "list-provers" the terminal strip types `$ why3 config list-provers`, and its output appears in an *example output* frame:
  ```
  Alt-Ergo 1.30
  CVC4 1.5
  Coq 8.6
  ```
  On "first word" each line's first word underlines gold: *the identifier you pass to `-P`*.

### S2-3 · Pause: which goal fails?
**VO:** Before we run a prover: one of these three goals can never be proved, by any prover. Which one, and why? Pause the video and try it. <gap 4>

*Animation, slide S2-3 · Pause*
- The `hello_proof.why` panel, with three blank chip outlines beside G1, G2 and G3. The countdown ring runs at the top right. Nothing else moves.

---

## S3. In the graphical tool

### S3-1 · The window, and a task
**VO:** Open the file with why3 ide hello underscore proof dot why. On the left, a tree: one file, holding one theory, holding three goals. On the right, the source. Click goal G1, then the Task tab, and you see exactly what a prover would be sent: the goal, and above it its local context, here empty. That bundle, a goal with everything it may assume, is called a task.

*Animation, slide S3-1 · The window, and a task*
- **The device: the Task tab pulled out like a drawer.** The window schematic (recurring) draws itself, tagged *schematic of the Why3 window*: a tree on the left (`hello_proof.why` ▸ `HelloProof` ▸ `G1` `G2` `G3`, each with a blank chip), the source pane top right, and messages at the bottom.
- On "one file, holding one theory, holding three goals" the three tree levels indent in, one after another.
- On "Task tab" the G1 row highlights, and the Task tab slides out from behind the source tab like a drawer, showing:
  ```
  ------------ Local Context ------------
  ---------------- Goal ----------------
  goal G1 : true
  ```
  On "local context, here empty" the space between the two rulers flashes faintly: *empty*.
- On "task" a bracket wraps context and goal together: *task = goal + what it may assume*.

### S3-2 · Calling a prover
**VO:** Now right-click the theory and choose Alt-Ergo. Selecting the theory runs the prover on every goal in it. A moment later, G1 and G3 have green checks: proved. G2 keeps a question mark. That's the answer to the pause. G2 needs true implies false, and that's simply false. No prover will ever prove it.

*Animation, slide S3-2 · Calling a prover*
- **The device: the tree warmed by the first proofs. `lightLeak`, the video's only one.** In the schematic a context menu opens on `HelloProof`, and *Alt-Ergo* highlights.
- On "every goal in it" three thin lines run from the theory row to its three goals at once.
- On "green checks" the chips beside G1 and G3 flip to green, and a warm `lightLeak` washes across the tree from the left edge. G2's chip flips to amber `?` and stays cool, outside the light.
- On "simply false" the left half of G2, `(true -> false)`, takes a red underline in the source pane, with the caption *true ⇒ false is false*.

### S3-3 · Splitting a goal
**VO:** You don't have to send a goal whole. You can apply a transformation. G2 is an "and" of two parts, so choose Split VC: it becomes two subgoals. Run Alt-Ergo again: the second part, true or false, is proved, and the first still isn't. With proved rows piling up, collapse them with the exclamation mark key.

*Animation, slide S3-3 · Splitting a goal*
- **The device: a wishbone pulled apart at the "and".** G2's row in the tree grows a child node `split_vc`. In the source pane G2's formula lifts out as a wishbone shape, `(true -> false)` on one arm and `(true \/ false)` on the other, joined at `/\`.
- On "two subgoals" the wishbone snaps at the join. Each arm drops into the tree as a subgoal row under `split_vc` (*0* and *1*).
- On "proved" subgoal 1's chip turns green; subgoal 0 stays amber.
- On "collapse" a key cap `!` presses, and every fully proved branch folds shut (G1, G3 and subgoal 1), leaving only the unproved path open.

### S3-4 · The last resort, and why it fails
**VO:** As a last resort, you can call an interactive prover on the stubborn part. Pick Coq, now Rocq, and Why3 writes a proof file for you to complete, opening it in the Coq editor. Keep its comments: Why3 needs them to regenerate the file when the goal changes. But look at what it asks you to prove: G2 is False. Nobody can prove that. When a goal is false, the fix isn't a cleverer proof. It's a correct file.

*Animation, slide S3-4 · The last resort*
- **The device: a claim that won't stand still. `noiseDisplacement`, the video's only one.** A second window slides over the schematic, tagged *schematic of the Coq editor*. Its file types in:
  ```
  (* This file is generated by Why3's Coq driver *)
  (* Beware! Only edit allowed sections below    *)
  Require Import BuiltIn.
  Require BuiltIn.

  (* Why3 goal *)
  Theorem G2 : False.
  Proof.

  Qed.
  ```
- On "Keep its comments" the two comment lines and `(* Why3 goal *)` take a strip of masking tape each, with a tag: *keep: Why3 regenerates around these*.
- On "False" the line `Theorem G2 : False.` begins to ripple under `noiseDisplacement`, its letters wobbling as if the line can't hold itself up. The space between `Proof.` and `Qed.` stays empty.
- On "a correct file" the editor window slides away, and the ripple stops.

---

## S4. What a session remembers

### S4-1 · Edit the file, then pause
**VO:** So fix the input. In the source, change the first true in G2 to false: now false implies false, and true or false. Then save and refresh, with Control R. Before we look: what happens to the proof attempts already in the tree? Which survive, and which can no longer be trusted? Your turn. <gap 4>

*Animation, slide S4-1 · Edit, then pause*
- **The device: a one-word splice.** In the source pane a caret moves to the first `true` in G2. The word lifts out, and `false` drops into its place in a slightly brighter teal, so the new line reads `goal G2: (false -> false) /\ (true \/ false)`.
- On "Control R" two key caps press together: `Ctrl` `R`.
- At "Your turn" the countdown ring starts. The tree shows every chip as it was (G1 and G3 green; G2 with its split and its Alt-Ergo and Coq attempts). Nothing moves.

### S4-2 · The session database
**VO:** The answer: nothing is lost. The first time you opened the file, Why3 created a session, a database kept as an XML file. Every proof attempt and transformation is recorded there. On refresh, goals that didn't change get their proofs back as they were. For the parts that did change, the old attempts are still shown, but marked obsolete. They tell you what was tried, not what is true now. So retry them, with any prover.

*Animation, slide S4-2 · The session database*
- **The device: the office daybook, every attempt pressed into its page. `emboss`, the video's only one.** A bound daybook opens below the schematic, labelled *session (an XML file beside your source)*. Rows write onto its page: *G1 · Alt-Ergo · proved*; *G3 · Alt-Ergo · proved*; *G2 · split_vc*; *G2.0 · Alt-Ergo · unknown*; *G2.0 · Coq · unproved*; *G2.1 · Alt-Ergo · proved*. As each row writes, `emboss` presses it into the paper in relief.
- On "didn't change" the G1 and G3 rows lift off the page and re-attach to their tree rows, which stay green.
- On "marked obsolete" every row under G2 tints amber in the tree, and the word *(obsolete)* stamps after it. On the page the same rows stay embossed, because the record still exists.
- On "retry" a small prover-menu icon pulses beside G2.

### S4-3 · Replaying
**VO:** Instead of pushing a prover button for each one, replay them: in the Tools menu, Replay valid obsolete proofs. The same is available in batch, as why3 replay. Run on the original file, it prints two out of three, replay OK. OK doesn't mean everything is proved. It means nothing differs from what the session recorded. And the tree underneath reminds you which goal, G2, is still not proved.

*Animation, slide S4-3 · Replaying*
- **The device: two ledgers laid side by side and compared line by line.** The terminal strip types `$ why3 replay hello_proof`, and the *example output* frame shows:
  ```
   2/3 (replay OK)
     +--file ../hello_proof.why: 2/3
        +--theory HelloProof: 2/3
           +--goal G2 not proved
  ```
- On "nothing differs" two narrow columns slide in beside the output, *recorded* and *this run*. Three rows, G1, G2 and G3, are compared pairwise: a short horizontal line joins each pair, and each joining line shows `=`.
- On "OK doesn't mean everything is proved" the `OK` and the `2/3` both outline, linked by a caption: *OK = no differences · 2/3 = proved so far*.
- On "still not proved" the last output line glows amber.

### S4-4 · Cleaning, and new prover versions
**VO:** Once a project is fully proved, you can tidy up. Delete removes one attempt. Clean, the C key, removes every unsuccessful attempt that has a successful one beside it. There's no undo. And when you upgrade a prover, old sessions still name the old version. On replay, Why3 asks what to do: keep the old attempts, remove them, upgrade them to the new prover, which marks them obsolete so they must be replayed, or copy them, keeping both. It remembers your choice per prover.

*Animation, slide S4-4 · Cleaning, and new prover versions*
- **The device: slats closing over the failures. `venetianBlinds`, the video's only one.** In the tree a goal shows three attempts (*illustration*): one green and two amber. On "Delete" a key cap `Delete` presses and one chosen row disappears.
- On "Clean, the C key" a key cap `C` presses, and the two amber attempts that sit beside a green one close away behind `venetianBlinds` slats, which stay shut. On "no undo" a small caption sets under them: *no undo*.
- On "upgrade a prover" the scene clears to a dialog box (*schematic*) titled *prover upgraded*, with four buttons: **Keep**, **Remove**, **Upgrade** (with a small amber chip: *becomes obsolete · replay required*), **Copy** (*both kept*).
- On "remembers your choice" a tick lands on one button, and a line from it writes into the *why3.conf* card (callback S2-2): *choice saved per prover*.

---

## S5. The command line

### S5-1 · One command, thirteen jobs
**VO:** Everything so far has a command-line form. The tool is a single command, why3, followed by a subcommand and its options. There are thirteen. Four matter today: config, ide, prove and replay. The rest cover other jobs: execute and extract run and compile programs; doc, pp and wc document, print and measure your files; realize, session, show and bench manage interactive proofs, sessions and batch runs. Each one explains itself with dash dash help.

*Animation, slide S5-1 · One command, thirteen jobs*
- **The device: a jack panel with thirteen sockets.** The line `why3 [general options…] <command> [specific options…]` sets across the top. Below it, a panel of thirteen labelled sockets in a 5 × 3 grid (the last row short): config, ide, prove, replay; execute, extract; doc, pp, wc; realize, session, show, bench.
- On "Four matter today" four patch cords plug into *config*, *ide*, *prove* and *replay*. Those sockets light green; the others stay dim but labelled.
- On "The rest" each group of dim sockets gets a one-line bracket caption as it's named: *run and compile*, *document, print and measure*, *interactive proofs, sessions and batch runs*.
- On "help" a small `--help` tag hangs from the panel's edge.

### S5-2 · The config subcommands
**VO:** why3 config has five subcommands. Detect finds provers, and creates the configuration file if there isn't one. Add-prover registers one by hand: for example, a second version under its own executable name, with a shortcut. List-provers shows what's registered, by name, version and alternative. List-supported-provers shows the names Why3 knows. And show prints the full configuration. Only detect and add-prover write to the file. And only the prover versions are stored; the rest is rebuilt each time Why3 starts.

*Animation, slide S5-2 · The config subcommands*
- **The device: an accordion of configuration sections.** Five subcommand names stack on the left. As each is named, it lights, and the two that write (*detect*, *add-prover*) take a small pen icon.
- On "for example" the strip shows `$ why3 config add-prover CVC4 /usr/local/bin/cvc4-dev cvc4-dev`, with the three arguments bracketed *known prover name*, *executable*, *shortcut*.
- On "show" the why3.conf card (callback S2-2) opens on the right as a short stack of folded sections, `[partial_prover]`. Each fold opens out like an accordion into a long `[prover]` section, with *expanded each time Why3 starts* under it.
- On "only the prover versions are stored" every unfolded part fades back to its folded size; only the version line stays bright.

### S5-3 · why3 prove
**VO:** To prove from the command line, name a prover with dash capital P, then the file. Each goal prints one line: G1, valid, with its time and steps; G2, unknown; G3, valid. Unlike the graphical tool, this saves nothing. No session is written, so there's nothing to replay later. To check only some goals, add dash capital T for a theory and dash capital G for each goal.

*Animation, slide S5-3 · why3 prove*
- **The device: a counter with no daybook.** The terminal strip types `$ why3 prove -P Alt-Ergo hello_proof.why`. The *example output* frame fills one line at a time:
  ```
  hello_proof.why HelloProof G1: Valid (0.00s, 1 steps)
  hello_proof.why HelloProof G2: Unknown (other) (0.01s)
  hello_proof.why HelloProof G3: Valid (0.00s, 1 steps)
  ```
  A status chip sets at each line's end: green, amber, green.
- On "this saves nothing" the daybook from S4-2 appears beside the terminal, then closes and slides away. The terminal stands alone, with a small caption: *no session written*.
- On "dash capital T" a second command types: `$ why3 prove -P Alt-Ergo hello_proof.why -T HelloProof -G G2 -G G3`. Only the G2 and G3 lines answer.

### S5-4 · Pause: which goals get checked?
**VO:** One rule decides what those options mean. Dash capital T applies to the file just before it. Dash capital G applies to the theory just before it. A file with no theory named has every theory checked, and a theory with no goal named has every goal checked. So, with two files, a dot why and b dot why, which goals does this command check? Try it. <gap 4>

*Animation, slide S5-4 · Pause*
- **The device: arrows that point backwards.** The command sets on the strip: `$ why3 prove -P Alt-Ergo a.why -T A1 -G g1 b.why`. Beside it, two small file cards (*illustration*): *a.why*: theories `A1` (g1, g2) and `A2` (h1); *b.why*: theory `B` (k1, k2).
- On "the file just before it" a curved arrow runs back from `-T A1` to `a.why`; on "the theory just before it" another runs back from `-G g1` to `A1`.
- At "Try it" the countdown ring starts. Nothing moves.

### S5-5 · The answer, and transformations by name
**VO:** From a dot why, only g1 of A1. A theory was named, so A2 is skipped, and a goal was named, so g2 is skipped. From b dot why, every goal: k1 and k2, since nothing follows it. Transformations work here too. why3 show transformations lists them by name. Add dash a, split underscore goal underscore right, and G2 is split before Alt-Ergo runs: one part unknown, one valid.

*Animation, slide S5-5 · The answer, and transformations by name*
- On "only g1 of A1" g1 lights green on the a.why card, and g2 and h1 grey out with a strike. On "every goal" k1 and k2 light green on the b.why card.
- **The device: an index scroll that stops on one name.** The strip clears and types `$ why3 show transformations`. A long two-part list scrolls past like an index, *Known non-splitting transformations* and *Known splitting transformations*, and stops with `split_goal_right` underlined.
- On "dash a" the command `$ why3 prove -P Alt-Ergo hello_proof.why -a split_goal_right -T HelloProof -G G2` types, and its *example output* answers:
  ```
  hello_proof.why HelloProof G2: Unknown (other) (0.01s)
  hello_proof.why HelloProof G2: Valid (0.00s, 1 steps)
  ```
- On "one valid" the two G2 lines take an amber and a green chip, and a thin bracket joins them: *one goal, split in two*.

---

## S6. What prove does, and what the answers mean

### S6-1 · Ten steps from file to verdict
**VO:** Here is everything prove does, in order. It reads the command line, then your configuration, then loads any plugins. It parses and type-checks your file. A program's modules become theories whose goals are its verification conditions. It picks the selected goals and makes each one a task. It applies your transformations, in order. With dash dash sub-goal, it keeps only the subgoals from one line of the file. Then the driver translates each task into the prover's own language. Finally the prover is called, and with dash dash check-ce, any counterexample is tested. Give dash capital D instead of dash capital P, and the translated task is printed instead of sent: you see exactly what the prover would read. The time limit is ten seconds by default; zero turns it off.

*Animation, slide S6-1 · Ten steps from file to verdict*
- **The device: one long dispatch form, travelled end to end. `xyTranslate`, the video's only one.** A single wide form (*illustration*) stretches far past the right edge of the screen. It has ten numbered boxes:
  1. *command line*;
  2. *configuration*;
  3. *plugins*;
  4. *parse + type-check (modules → theories, VCs as goals)*;
  5. *select goals → tasks*;
  6. *transformations, in order*;
  7. *`--sub-goal` filter*;
  8. *driver: translate for this prover*;
  9. *call prover · or print task (`-D`)*;
  10. *`--check-ce`*.
- The camera travels along it with `xyTranslate`, one box per clause of the narration. A slip marked *G2* rides in the current box: in box 6 it splits in two; in box 8 its text visibly changes alphabet, re-lettered in an angular prover syntax.
- On "printed instead of sent" box 9 forks: one arm runs to a prover desk, the other prints the translated task on a paper strip.
- At the end the camera stops on a footer strip: *`--timelimit` 10 s by default (0 = no limit) · `--stepslimit`, `--memlimit`: none by default · `--json`, `--color`*.

### S6-2 · Eight answers, three meanings
**VO:** A prover can answer eight ways. Valid: proved in the given context. Invalid: the prover knows it can't be proved. Then six that mean no verdict. Unknown: the prover stopped searching. Timeout, OutOfMemory and StepLimitExceeded: it hit a limit. Failure: the prover reported one. And HighFailure: the call itself went wrong, or the output matched nothing. The thing to remember: unknown is not false. Only Invalid says the goal is wrong.

*Animation, slide S6-2 · Eight answers, three meanings*
- **The device: answer cards dropped into three bins.** Eight cards fall from the top, one per answer named, each with its one-line meaning. They land in three labelled bins:
  - *proved*: Valid, with a green chip;
  - *disproved*: Invalid, with a red chip;
  - *no verdict*: Unknown, Timeout, OutOfMemory, StepLimitExceeded, Failure, HighFailure. Timeout takes the grey clock; the others take amber.
- On "unknown is not false" the Unknown card lifts out of its bin and hovers between *no verdict* and *disproved*. Then it settles firmly back into *no verdict*, and a caption sets: *unknown ≠ false*.

### S6-3 · When there's a counterexample
**VO:** Some provers can go further and return a model: values for your variables that break the goal. Why3 maps it back onto your source as a potential counterexample. With dash dash check-ce, it then runs the code, checking assertions as it goes, to confirm it. The result is one of these: the program really fails; a contract is too weak to prove it; one of the two; no good counterexample after all; or the check couldn't finish, and the potential one is shown with a warning.

*Animation, slide S6-3 · When there's a counterexample*
- **The device: a model note pinned to the source, then tried for real.** A small code panel (*illustration*: a two-line function and its failing postcondition). From a prover desk a note flies in: `x = 3`. It pins itself beside the line it names: *potential counterexample*.
- On "runs the code" a cursor steps down the function line by line, carrying `x = 3`. At the failing line it stops, with a red underline.
- On "one of these" five outcome cards fan out below:
  - *the program fails*;
  - *a contract is too weak*;
  - *either of those*;
  - *no good counterexample*;
  - *couldn't be verified: shown with a warning*.

  The first two cards are larger, as the main outcomes.

---

## S7. Recap

### S7-1 · The loop you'll live in
**VO:** So that's the loop. Install Why3, and your provers separately. Run why3 config. Write goals in theories. Prove them, in the graphical tool or with why3 prove. Split what's too big, and fix what's false. Let the session remember, and when your file changes, replay. And when a prover says unknown, remember it isn't saying no.

*Animation, slide S7-1 · The loop you'll live in*
- **The device: the four-chip key from the title, now earned.** The chip legend docked in the corner (S0-2) moves to centre. One step card sets per clause, in a ring round it:
  1. *install (+ provers)*;
  2. *why3 config*;
  3. *goals in theories*;
  4. *prove: ide or `why3 prove`*;
  5. *split · fix the file*;
  6. *session + replay*.

  Each card borrows one small icon from its earlier slide: the crate, the radar arm, the tag, the drawer, the wishbone, the daybook.
- On "remember it isn't saying no" the amber chip in the legend pulses once, and its label becomes *unknown, not no*.

**Storyboard notes (2026-12-15).** Files: `video/src/script.mjs` (title *First Proof*, slug `why3-guide-part1`, 8 chapters) with the narration in `video/src/script/p1.mjs` (S0-1 to S3-4) and `p2.mjs` (S4-1 to S7-1); scenes in `video/src/scenes/_shared.tsx` (window schematic, tree, daybook, desks, code box, terminal strip, badges), `a.tsx` (S0–S1), `b.tsx` (S2–S3), `c.tsx` (S4–S5-1), `d.tsx` (S5-2 to S7), `index.ts`, `thumb.tsx`; spoken forms in `video/tools/meta.mjs` (WRITTEN); storyboard page `storyboard/index.html` with 165 stills in `storyboard/stills/`. 25 scenes; estimated runtime 14:08 (narration 13:40 at 13.5 characters a second); three pause beats (S2-3, S4-1, S5-4) hold a Ring with nothing else moving. Deviations from the outline: the chip key docks in S0-2 and comes back in S7-1 rather than staying on screen between scenes; S1-1 shows the prover desks from the start and names them on cue; S1-3 names the packages in plain words ("the why3 package, plus the I-D-E package and the Coq package") rather than reading package names aloud; S4-2 puts the daybook beside the tree rather than below the window, and its emboss presses each record into the page as its own relief band (a full-page emboss only drew a dash texture); S4-4 shows four attempts (Alt-Ergo proved; Z3, CVC5, Coq unknown) so Delete and Clean each have a row to act on; S5-1 runs the four cords from the right edge in separate lanes so they don't cross the usage line; S5-2 shows the "writes the file" pens on "write" rather than on "detect"; S6-1 shows the prover's syntax as "(assert …)"; S6-3's `let f` code card is marked as an illustration. Narration otherwise follows the outline, with commas added and spoken forms for WhyML, Z3, CVC5, ide, pp, wc, Split VC, hello_proof.why, `--check-ce`, OutOfMemory, StepLimitExceeded and HighFailure. Effects: all six heavy effects used as planned (whiteBalance S1-3, lightLeak S3-2 at half opacity behind the tree, noiseDisplacement S3-4, emboss S4-2, venetianBlinds S4-4, xyTranslate S6-1); no substitutions. Kit/series bugs worked around part-locally: `Illus` draws its badge at 19 px and `Code`'s title/tag at 0.72 × size (under the 24 px floor), so the part uses its own `Badge` and `CodeBox`; the kit's `tools/meta.mjs` has a literal backspace where `\b` was meant in the WhyML caption rule (so it never matches; affects every part), fixed in this part's copy only; the SceneFrame push-in keeps moving slightly during pause beats (left as is). Not done, per the brief: no voicing, no MP4 render.

---

**Video (2026-12-16).** `out/why3-guide-part1.mp4`, 13:05, 1920×1080 at 30 fps, 8 chapters, 25 scenes. It was voiced by Clyde on eleven_v4 (about 10,013 characters). The storyboard was rebuilt at the voiced timing (165 stills). The three countdowns are silent, and only the ring moves during them. Fixed after watching the render: the light leak on S3-2 now passes through in about four seconds (it used to sit over the tree), the G1 and G2 tags on S2-1 no longer touch, and the configuration card's badge on S2-2 sits above the card. It plays from `deck/`.

## Appendix A. Coverage

Every important point on the source pages, where it lands, and how. *Spoken* = in the narration, *screen* = on screen only, *both* = both.

| # | Point | Page | Slide | How |
|---|---|---|---|---|
| 1 | Why3 is a platform for deductive program verification | 5 | S1-1 | both |
| 2 | WhyML: a language for specification and programming | 5 | S1-1 | both |
| 3 | External provers, automated and interactive, discharge verification conditions | 5 | S1-1 | both |
| 4 | Standard library: logical theories (int and real arithmetic, Booleans, sets, maps) and data structures (arrays, queues, hash tables) | 5 | S1-1 | both |
| 5 | Extraction to correct-by-construction OCaml | 5 | S1-2 | both |
| 6 | WhyML as an intermediate language for C, Java, Rust, Ada | 5 | S1-2 | both |
| 7 | A reimplementation of the former Why platform; modular and generic; usable as a library (API); new provers can be added | 5 | S1-2 | both (the history and API on screen and spoken; "add a prover" carried by S5-2's add-prover) |
| 8 | Open source, LGPL 2.1; opam and Debian packages | 5 | S1-2 | screen |
| 9 | Every declaration occurs inside a theory | 6 | S2-1 | both |
| 10 | hello_proof: G1, G2, G3; G1 and G2 propositional, G3 needs integer arithmetic | 6 | S2-1 | both |
| 11 | `use int.Int` imports a standard-library theory | 6 | S2-1 | both |
| 12 | Run `why3 config` before anything (prover autodetection) | 6, 8 | S2-2 | both |
| 13 | `why3 ide hello_proof.why` launches the GUI | 7 | S3-1 | both |
| 14 | The tree view: file ▸ theory ▸ goals; source pane | 7 | S3-1 | both |
| 15 | The Task tab shows the task for the selected goal (local context + goal) | 7, 8 (Fig. 2.2) | S3-1 | both |
| 16 | Provers are chosen from the context menu; multi-select or select the parent theory or file to run on several goals | 8 | S3-2 | both (selecting the theory spoken; multi-select dropped, see note) |
| 17 | Green check = proved; question mark = not proved | 8 | S3-2 | both |
| 18 | G2 cannot be proved by any prover (it's invalid) | 8, 10 | S2-3, S3-2 | both |
| 19 | Transformations as an alternative to calling a prover; Split VC turns the conjunction into subgoals | 9 | S3-3 | both |
| 20 | Collapse proved goals (View menu, shortcut `!`) | 9 | S3-3 | both |
| 21 | Calling Coq as a last resort; a generated file opens in CoqIDE | 9–10 (Fig. 2.5) | S3-4 | both |
| 22 | Don't remove the generated comments; Why3 needs them to regenerate the file | 9 | S3-4 | both |
| 23 | An invalid goal can't be proved: fix the input | 10 | S3-4 | both |
| 24 | Editing the source in the GUI; changing G2's first true to false | 10 | S4-1 | both |
| 25 | Refresh with Save all and Refresh session, Ctrl-R | 10 | S4-1 | both (spoken as Control R; menu name dropped) |
| 26 | Proof attempts and transformations are saved in a database, an XML file created on first open | 11 | S4-2 | both |
| 27 | Unchanged goals get their proofs back; changed parts' attempts shown and marked "(obsolete)" | 11 (Fig. 2.6) | S4-2 | both |
| 28 | Retry the unproved goals with any prover | 11 | S4-2 | spoken |
| 29 | Replay valid obsolete proofs (Tools menu) | 11 | S4-3 | both |
| 30 | `why3 replay` in batch; the output "2/3 (replay OK)" with the tree | 11 | S4-3 | both |
| 31 | "replay OK" means no differences from the stored run; the tree reminds you G2 is not proved | 11 | S4-3 | both |
| 32 | Remove node (Delete); Clean node (C) removes unsuccessful attempts where a successful one exists; no undo | 11 | S4-4 | both |
| 33 | `why3 prove` checks goals in batch | 12 | S5-3 | both |
| 34 | `why3 config list-provers`; the first word is the prover's identifier | 12 | S2-2 | both |
| 35 | `why3 prove -P Alt-Ergo hello_proof.why` and its three result lines | 12 | S5-3 | both |
| 36 | The command line does not save proof attempts or transformations | 12 | S5-3 | both |
| 37 | `-T` theory and `-G` goal(s) to select | 12 | S5-3 | both |
| 38 | `why3 show transformations` lists non-splitting and splitting transformations | 12 | S5-5 | both |
| 39 | `-a split_goal_right` before proving; output Unknown then Valid | 12 | S5-5 | both |
| 40 | Install via opam (`why3`, `why3-ide`, `why3-coq`) | 30 | S1-3 | both |
| 41 | Docker image with a few provers; browser IDE with WHY3IDE=web on port 8080 | 30–31 | S1-3 | both (the X-server invocation dropped) |
| 42 | Build from source: configure, make, make install | 31–32 | S1-3 | both |
| 43 | Provers are installed separately; Alt-Ergo is available via opam | 32–33 | S1-3 | both |
| 44 | Run `why3 config` after installing a prover or a new version; it scans PATH and updates the config file | 33 | S2-2 | both |
| 45 | Several versions of one prover; `config add-prover` with executable name and shortcut | 33, 39 | S5-2 | both |
| 46 | `list-supported-provers` gives the known names | 33, 38–39 | S5-2 | both |
| 47 | After a prover upgrade, the GUI asks Keep / Remove / Upgrade (marked obsolete, must replay) / Copy; the choice is recorded per prover in the config | 33 | S4-4 | both |
| 48 | Replay honours the stored upgrade policy | 34 | S4-4 | spoken ("On replay, Why3 asks… remembers your choice") |
| 49 | `why3 [general options] <command> [specific options]` | 36 | S5-1 | screen |
| 50 | The 13 commands and what each does | 36 | S5-1 | both (four in detail, nine grouped) |
| 51 | `--help` on every command | 37 | S5-1 | both |
| 52 | `config detect` creates the config file if none exists | 38–39 | S5-2 | both |
| 53 | Only prover versions are stored; the rest is regenerated at each startup | 38 | S5-2 | both |
| 54 | Only detect and add-prover modify the file | 39 | S5-2 | both |
| 55 | `config show` expands `[partial_prover]` into `[prover]` | 39 | S5-2 | screen |
| 56 | prove reads WhyML (.mlw) by default; plugins can add other formats (`--format`, `show formats`) | 39–40 | S6-1 | screen (box 4) |
| 57 | The prove pipeline's ten steps | 40 | S6-1 | both |
| 58 | Modules become theories with VCs as goals | 40 | S6-1 | both |
| 59 | `--theory` applies to the previous file; `--goal` to the previous theory; none selected means all | 40 | S5-4, S5-5 | both (pause quiz) |
| 60 | Transformations applied in order of appearance | 40 | S6-1 | both |
| 61 | `--sub-goal` keeps sub-goals by line (and explanation) | 40–41 | S6-1 | both |
| 62 | Driver: the prover's driver, or `-D` to print the task in the driver's format instead of calling | 40–41 | S6-1 | both |
| 63 | `--check-ce`: validate a counterexample by runtime assertion checking | 40, 42–43 | S6-1, S6-3 | both |
| 64 | The eight prover answers and their meanings | 40–41 | S6-2 | both |
| 65 | `--timelimit` default 10 s, 0 disables; step and memory limits default none | 41–42 | S6-1 | both (time spoken, the rest on screen) |
| 66 | `--json`, `--color` output | 42–43 | S6-1 | screen |
| 67 | Potential counterexample: the prover's model mapped to source locations and variables | 43 | S6-3 | both |
| 68 | Validated counterexample categories (non-compliance, underspecified contract, either, none, could not verify) | 43 | S6-3 | both |
| 69 | User-defined provers and shortcuts win over detected ones on a clash | 38 | — | *dropped*: advanced configuration detail |
| 70 | Multi-select of goals (Shift/Ctrl-click) | 8 | — | *dropped*: a GUI detail; selecting the parent theory is shown instead |
| 71 | Install details: OCaml, LablGtk3, proof assistants installed before Why3, `--enable-local`, API install, uninstall, the replay smoke test after install | 31–32 | — | *dropped*: install reference (the smoke test is a replay, which S4-3 teaches) |
| 72 | Docker with an X server and the wrapper scripts | 30–31 | — | *dropped*: install reference (the second script also lacks `run`, see Appendix C) |
| 73 | Emacs and Vim modes; shell auto-completion | 34–35 | — | *dropped*: editor and shell setup, pure reference |
| 74 | General options (`-L`, `--no-stdlib`, `-C`, `--extra-config`, debug flags, `--print-datadir`, `--print-libdir`) and the environment variables WHY3CONFIG, WHY3LIB, WHY3DATA | 37–38 | — | *dropped*: pure reference |
| 75 | Advanced users editing `provers-detection-data.conf` | 33, 38 | — | *dropped*: advanced reference |
| 76 | Other prove options: `--extra-expl-prefix`, `--meta`, `--print-theory`, `--print-namespace`, `--parse-only`, `--type-only`, the `--rac-*` options, `--ce-log-verbosity` | 41–42 | — | *dropped*: pure reference |
| 77 | "When counterexamples come only from a split goal" (the relevant function is defined only for sub-VCs, e.g. after split_vc) | 43 | — | *dropped*: the sentence is unclear in the source (Appendix C); counterexamples are only introduced here |
| 78 | Availability URLs, contact forum and mailing list, bug tracker | 5 | — | *dropped*: contact details |
| 79 | Acknowledgements | 5 | — | *dropped*: no names, by rule |
| 80 | Session statuses under a prover upgrade with interactive provers (Copy duplicates edited scripts) | 33 | — | *dropped*: interactive-proof detail |

**80 rows: 68 communicated, 12 dropped** (2 advanced configuration or GUI details, 6 pure reference or install/editor setup, 1 unclear in the source, 1 contact details, 1 acknowledgements by rule, 1 interactive-proof detail).

---

## Appendix B. Checks

`check/part1-goals.py`, run with `python3 -I`: **14 checks pass.**
- G1 is valid. G2 as written is false (true ⇒ false is false), so no prover can prove it. Split, the left part is false and the right part true. Edited to `(false -> false) /\ (true \/ false)`, it is valid. G3's `x * x >= 0` holds on every integer from −100,000 to 100,000 (and always, since a square is never negative).
- The first Alt-Ergo run proves G1 and G3, and the replay tally is 2/3.
- The pause quiz on goal selection: `a.why -T A1 -G g1 b.why` selects `A1.g1` from a.why and every goal of b.why. This is simulated from the stated rule; the files are illustrations. The source's own example `-T HelloProof -G G2 -G G3` selects G2 and G3.
- Counted lists on screen: 13 commands, 8 prover answers, 10 pipeline steps, 5 config subcommands (2 that write the file), and 4 upgrade choices.

Not checkable here (Why3 is not installed): the actual tool outputs, timings and step counts. They are copied from the source and framed as *example output*.

---

## Appendix C. Source notes and corrections

1. **"Simplify" (p. 12).** "Here is how you can split the goal G2 before calling Simplify on the resulting subgoals": the command shown runs Alt-Ergo (`-P Alt-Ergo`). The video simply shows and says Alt-Ergo (S5-5), without pointing at the slip.
2. **"Three options", four listed (p. 33).** The prover-upgrade popup is said to offer three options, then four are listed (Keep, Remove, Upgrade, Copy), and the closing sentence says three again. S4-4 shows four.
3. **"cvc4 for CVC3" (p. 33)** should read "cvc4 for CVC4". Not shown.
4. **`why3 config` versus `why3 config detect`.** Pages 6 and 33 say `why3 config`; p. 38 says the usual command is `why3 config detect`. The video says `why3 config` (as in the walkthrough) and names `detect` as the subcommand that does the work (S5-2).
5. **Dated versions.** The command-line example lists Alt-Ergo 1.30, CVC4 1.5 and Coq 8.6, while the screenshots show Alt-Ergo 2.3.3 and Coq 8.16.1. CVC4 is succeeded by cvc5, and Coq is now Rocq. Versions appear only inside *example output* frames, and S1-1 names CVC5 among current provers.
6. **Docker wrapper (p. 31).** The browser-mode script reads `exec docker --rm -p 8080:8080 …`, which is missing `run`. Not shown, because the scripts are dropped.
7. **The session command (p. 34)** is said to do "move or copy operations … using filters"; that belongs to a later page and isn't verified here. Not shown.
8. **Unclear sentence (p. 43):** "The relevant function is generally only defined, when the counterexample is not generated for the VC of the complete program…". Its meaning isn't clear enough to state. Dropped.
9. **Garbled sentence (p. 43):** "When the selected prover has alternative counterexample…" presumably means "when the selected prover has counterexample support". S6-3 says "some provers can go further and return a model".
10. **Typos (p. 38):** "clahes", "chsen", "the detect one". Not shown.
11. **p. 41:** "is shown the normal output" is missing "in". Not shown.

---

## Appendix D. Devices rejected because earlier outlines used them

Checked against the Creusot outlines (`plus-one-proved`, `every-time-round`, `know-the-edges` and the rest), `proving-programs`, `verified-rust/*`, `one-way-in`, `ten-percent-right`, `pause-and-build/part1` and `what-the-proof-used`. No other part of this series existed when this was written.
- **Prover cartridges clicking into an analyser, and a microtome slicing Coma into sections** (*Plus One, Proved*). The provers are here outside desks across a gap instead (S1-1).
- **A kit case whose foam cut-outs fill** (*Plus One, Proved*'s install scene). Here, three crates with the same contents (S1-3).
- **A lab protocol on a clipboard** as the title device (*Plus One, Proved*). Here, the four-chip key (S0-2).
- **"Eight goals wired to three machines; any one machine's answer turns a goal green"** (an earlier proving outline). Calling a prover here is a context menu and lines to the goals, with the light as the effect (S3-2).
- **A sticky correction note** was considered for the Simplify slip, then dropped: a standalone video doesn't point at its source's errors.
- **A green "all goals proved" card** (*Know the Edges*) and **rows of status chips / a VERIFIED stamp** (*What the Proof Used*). The goal-status chip is used only beside single goals and as a four-chip key, never as a verdict card or stamp.
- **A line diagram of five stations** and **a timetable** (*Every Time Round*), and **trains and mileposts** (earlier outlines). The prove pipeline is a long dispatch form, not a rail line (S6-1).
- **Three safe doors, and three frosted cabinet panes clearing** (*Proving Programs*). The answer vocabulary uses sorting bins instead (S6-2).
- **A conveyor** (Alpaydın videos). Rejected for the pipeline.
- **A signal box panel clearing lamp by lamp** (*Every Time Round*). The command map is a jack panel with patch cords instead (S5-1); it has no lamps-in-sequence motion.
