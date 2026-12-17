# When Automation Runs Out *(working title)*
### Interactive proof assistants in Why3: handing a goal over and replaying the script, realizations that replace trusted axioms with definitions and proofs, the rules a generated Coq (now Rocq), Isabelle or PVS file follows, and the rest of the toolbox: editor modes, shell completion, the experimental invariant finder, and the attribute, meta and debug-flag lists

*An outline for one video of the Why3 guide series, from `material/Why3-docs.pdf` (the Why3 1.9.0 manual): interactive provers, realizations, Coq, Isabelle/HOL and PVS (PDF pp. 125–129), the realize command (pp. 64–65), editor modes, shell completion and the invariant-inference build (pp. 34–35), and the attribute, meta and debug-flag lists (pp. 177–180, minus the extraction and Java attributes). Related lines used: the Edit action (pp. 46–47), the Editors tab (p. 49), prover upgrades for interactive provers (p. 33), the why3-coq package and installing assistants before Why3 (pp. 33–34).*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

- **It is standalone.** It never says "the manual", "the documentation", "this chapter", a section, figure or page number, and never refers to another video. It names no people and no publications. It makes no promise of later videos. It assumes the viewer has used Why3's graphical tool, run automatic provers on goals and seen the goal-status chips; it re-teaches in one line what an axiom, a theory and a driver are.
- **Review only.** Why3, Coq, Isabelle and PVS are not installed and not run. Every script and file on screen is either copied from the source and labelled *example*, or written for the video and labelled *illustration*. The Coq block rules and both Coq pauses, the PVS chunk rules and its pause, and the shipping configuration are checked by `check/part16-*.py` (Appendix B).
- **Dated versions are shown as dated.** The source supports Isabelle2018 and Isabelle2019 only, and PVS 6.0. The narration says "Why3 1.9 lists…" for each and tells the viewer to check their own release; the dates go in Appendix C. Coq is introduced as "Coq, now called Rocq" once (S3-1); after that the video says Coq, because the file conventions, CoqIDE and Proof General all carry the old name.
- **No distribution paths on screen.** The Isabelle component path, the share-directory sub-folders and the example directory are not shown; the narration says "Why3's Isabelle component", "the shared data directory". Commands a user types (`why3 --print-datadir`, `sudo make install-bash`) are shown.
- **Short gaps between scenes:** about 0.6 s, no end holds. Three pause beats (S3-4, S3-6, S5-3), each with the 4-second countdown ring. During a countdown only the question and its figure show, and nothing moves.
- **One animation per slide, written under its beat (*Animation, slide Sx-y*), and no device twice.** Each animation shows what the narration is on, and moves only while the narration is on it. Invented pictures (the theory with `f`, `f_pos`, `double`; every script; the timeline of edits) are tagged *illustration*.
- **Recurring elements:**
  - **The goal-status chip** (series-wide): green check = proved (#4fb37a); amber question mark = unknown (#e0a84a); red cross = invalid; grey clock = timeout. Here an amber chip turns green when an assistant's script is replayed (S1-1), and the chip rides on the dinghy.
  - **The dinghy**: a small sailboat whose sail is the automatic provers and whose oars are the proof assistant. Built in S0-1, called back in S7-1.
  - **The folding screen**: four painted panels, one per part of the video (*hand-off*, *realizations*, *three assistants*, *toolbox*). Unfolds in S0-2; each panel brightens as its part begins (S1-1, S2-1, S3-1, S6-1); folds shut in S7-1.
  - **The small theory** (*illustration*): an abstract function `f`, an axiom `f_pos` (f x is positive), a definition `double`, and two goals `double_f` and `f_ne`. Used for every Coq and PVS script, so the viewer reads the same names throughout.
  - The countdown ring.
- **Heavy effects** (`@remotion/effects`), each used once, for one meaning:

| Effect | Slide | Meaning |
|---|---|---|
| `shine` | S2-5 | a realized theory: once the meta is in the driver, a single glint passes along the one line that now replaces the theory's declarations |
| `zigzag` | S3-1 | an empty line added inside a generated block: the block kinks and breaks in two |
| `filmBurn` | S3-2 | a line pencilled into the generated header burns away on regeneration |
| `fisheye` | S3-7 | the naive reader's eye: a lens bulges over the word `Qed` inside a comment, the only thing it sees |
| `sphere` *(reused)* | S4-3 | the Isabelle server: one globe that stays running while every replay docks onto it |
| `rainFall` *(reused)* | S6-4 | the toolbox's lists of names coming down as rain, each drop settling into its pond |

  The first four are fresh in this series. `sphere` was used once before in the series for a value sealed in a ball with only its ghost model on the surface; here it means one long-lived process shared by many short jobs. `rainFall` was used once before for elements falling out of an iterator one at a time; here it means a reference list sorted into three groups. Both meanings are new.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 17.8 min: 8 sections, 31 beats, about 14,000 characters of narration at about 13.5 characters a second (≈ 17.3 min), plus three 4 s pauses and about 0.6 s between scenes. The toolbox section is reference material, compressed into four map-style slides. |
| **Assumed audience** | Someone who proves WhyML programs with automatic provers and has met a goal none of them can close. They may have used Coq, Isabelle or PVS a little, or not at all. They want to know how Why3 hands a goal over, how their hand-written proof survives Why3 rewriting the file, and what realizations are for. |
| **Thesis** | When the automatic provers give up, Why3 hands the goal to a proof assistant, and from then on replays the script you wrote. The same machinery lets you **realize** a theory: give its symbols definitions and its axioms proofs, so they no longer have to be trusted. Your work survives regeneration only if the file keeps the conventions Why3 reads it by: empty lines, marker comments, and a few words kept out of the wrong places. |
| **One-line answer** | Write the proof once, keep the markers, and Why3 replays it for you. |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **interactive prover** or **proof assistant** (a prover you guide by hand, step by step), **proof script** (the saved steps), **replay**;
- **axiom** (a statement accepted without proof), **uninterpreted symbol** (declared but not defined), **consistent** (nothing false can be proved), **realization**;
- **driver** (the file that tells Why3 how to talk to one prover), **meta** (a declaration read by drivers and transformations);
- **generated block** and **user block**, **chunk** (PVS);
- **abstract interpretation** (computing facts about a program by running it on approximate values), **attribute**, **debug flag**.

### Notation on screen
- Code and commands in JetBrains Mono on dark slate cards; commands start with `$`.
- Coq scripts in JetBrains Mono; Why3's marker comments (`(* Why3 goal *)`, `(* Why3 assumption *)`) in the series green; user-written lines in warm white; lines that will be lost in amber.
- PVS in JetBrains Mono, `% Why3` markers in green.
- ⇒ never ⟹; ≤ ≥ ≠ in prose. Coq and PVS code keeps its own operators (`->`, `<>`, `>=`).
- Every raw div sets `color: C.text`.

---

## S0. Opening (~0.9 min)

### S0-1 · When the sail goes slack
**VO:** You have tried every automatic prover you have. Alt-Ergo, Z3, cvc5: each one comes back with a question mark. Splitting the goal didn't help, and neither did a longer time limit. You are sure the goal is true, but it needs an argument no solver will find on its own. That's when Why3 hands the goal to an interactive proof assistant, and you write the proof yourself.

*Animation, slide S0-1 · When the sail goes slack*
- **The device: a dinghy becalmed, then rowed** (recurring). A small sailboat sits on a flat dark sea. Its sail carries three prover names in mono, stacked: *Alt-Ergo*, *Z3*, *cvc5*. An amber goal chip rides on the bow.
- On each prover name, a few wind lines blow in from the left; the sail fills a little, the boat creeps forward, and the wind lines thin out.
- On "a question mark" the last wind line fades. The sail goes slack and hangs. The boat stops; a faint wake behind it dies away.
- On "splitting" and "a longer time limit", two small tags (*split*, *10 s → 60 s*) puff against the sail and drop off. Nothing moves.
- On "interactive proof assistant", a pair of oars slides out from the hull, the blades labelled *proof assistant*. On "you write the proof yourself" they dip once; the boat moves again, slowly, under its own power.

### S0-2 · Title: When Automation Runs Out
**VO:** This is about what happens after that hand-off. First, how an interactive prover fits into a session. Then realizations: how to show that a theory's axioms are safe to trust, or connect them to an assistant's own library. Then the three assistants Why3 works with, Coq, Isabelle and PVS, and the rules each one's files follow. And last, the rest of the toolbox.

*Animation, slide S0-2 · Title*
- **The device: a folding screen** (recurring). The title *When Automation Runs Out* sets at the top. Below it a four-panel folding screen stands closed, edge-on.
- One panel unfolds on each clause, hinged like a real screen, each painted with a simple flat motif and a label: *hand-off* (a hand passing a chip), *realizations* (a key-shaped outline being filled), *three assistants* (three small file icons: `.v`, `.thy`, `.pvs`), *toolbox* (an outline of a toolbox).
- The goal-status key (series element) sits small at the lower left: green ✓ proved, amber ? unknown, red ✗ invalid, grey clock timeout.

---

## S1. Handing a goal over (~1.9 min)

### S1-1 · Two phases: edit, then replay
**VO:** An interactive prover works in two phases. First you edit: Why3 writes the goal into a script for the assistant, and you write the proof in that assistant's own editor. Then Why3 replays: it runs the saved script, with no help from you, each time the proofs are checked. In the graphical tool, the first phase is Tools, Edit. For an automatic prover, Edit just shows the file Why3 sent it. For an interactive one, it lets you add to or change the proof script. Your changes are saved, and you can get them back later, even if the goal itself has changed.

*Animation, slide S1-1 · Two phases*
- The *hand-off* panel of the folding screen brightens at the top edge.
- **The device: a wax cylinder recorder.** A phonograph with a horn and a fresh wax cylinder sits centre stage. On "you edit", a proof script (*illustration*: `intros x. unfold double. … Qed.`) types itself into a card beside the horn, and as each line appears the stylus cuts a groove around the turning cylinder. The cylinder is labelled with the goal's name, `double_f`.
- On "Why3 replays", the hand lifts away; a crank turns by itself; the stylus runs back along the groove. The script's lines light in order as the groove passes them, and the amber chip on the cylinder's label turns green.
- On "Tools, Edit", a small menu card (*Tools ▸ Edit*) appears at the top left with two rows: *automatic prover → shows the file sent*, *interactive prover → edit the proof script*.
- On "even if the goal itself has changed", the label's statement text changes one symbol (*illustration*: `0 <` → `0 <=`); the cylinder stays on its shelf, groove intact, with the chip now amber, ready to replay.

### S1-2 · Choosing the editor
**VO:** Some assistants offer more than one editor. Coq, for example, can be used in its own window, CoqIDE, or in Emacs with the Proof General mode. You choose under File, Preferences, on the Editors tab. There is a default editor for the Edit action, and for each installed prover you can pick another one, which overrides the default. Install Coq, and CoqIDE is chosen for it at first; this tab is where you would switch it to Emacs and Proof General.

*Animation, slide S1-2 · Choosing the editor*
- **The device: a hat stand.** A tall hat stand with a crown of hooks. The top hook holds a plain grey hat labelled *default editor*. Lower hooks are labelled with installed provers: *Coq*, *Isabelle*, *PVS* (*illustration*).
- On "CoqIDE", a small hat labelled *CoqIDE* drops onto the *Coq* hook.
- On "File, Preferences, on the Editors tab", the stand's base reveals a mono plate: *File ▸ Preferences ▸ Editors*.
- On "overrides the default", the *Isabelle* and *PVS* hooks stay empty and a thin line runs from each up to the grey default hat: they use it. The *Coq* hook's own hat sits in front of its line.
- On "switch it to Emacs and Proof General", the *CoqIDE* hat lifts off and a second hat, *Emacs + Proof General*, takes the hook.

### S1-3 · When the assistant is upgraded
**VO:** Scripts also matter when a prover is upgraded. When you replay a session that refers to an older version, Why3 asks what to do with the old attempts. Upgrade moves them to the new version and marks them obsolete, so they must be replayed; for an interactive prover, they reuse the scripts you already have. Copy keeps the old attempts and makes obsolete copies for the new version, and for an interactive prover, it duplicates every edited script too. Why3 records your choice for that prover, and you can discard it later in the preferences.

*Animation, slide S1-3 · When the assistant is upgraded*
- **The device: a sourdough starter, moved or shared.** A jar of starter labelled *Coq 8.11 attempts* (*illustration*), the bubbles in it each tagged with a short script line. Beside it a clean, empty jar labelled *Coq 8.20* (*illustration*).
- On "Upgrade", the whole starter is tipped out of the old jar into the new one. The old jar is left empty. Every bubble gains a small amber dot: *obsolete, replay needed*. A caption: *same scripts*.
- On "Copy", the scene resets: the starter stays in its old jar, and a spoonful is taken from it into the new jar and fed, rising with the same bubbles. Both jars now hold scripts; the new jar's bubbles are amber. A caption: *scripts duplicated*.
- On "records your choice", a small tag ties onto the new jar's neck: *Coq → copy (remembered)*. On "discard it", the tag unties and falls.

---

## S2. Realizations (~3.9 min)

### S2-1 · Why trust an axiom?
**VO:** Why3's theories are full of axioms: statements accepted without proof, about symbols that are declared but never defined. Every proof that uses them trusts them. And if one axiom is wrong, the theory is inconsistent: anything at all can be proved from it. A realization removes that trust. In a proof assistant, you give a real definition to some of the theory's undefined symbols, and a real proof to some of its axioms. Do that for all of them, and you have shown that the theory is consistent. It can also connect Why3's symbols to the assistant's own library, so later proofs can use the lemmas already there.

*Animation, slide S2-1 · Why trust an axiom?*
- The *realizations* panel of the folding screen brightens.
- **The device: a dollhouse with painted doors.** A dollhouse front stands open. Each room is a symbol or axiom of the small theory (*illustration*): `f`, `f_pos`, `double`. On `f` and `f_pos` the doors are only painted on, flat, with the words *declared* and *assumed*.
- On "anything at all can be proved", one painted door is shown as impossible (its frame drawn with a twist, like an impossible figure), and a thin crack runs from it through every floor.
- On "a real definition", the painted door on `f` swings open: behind it a furnished room with `Definition f (x:Z) : Z := x * x + 1` (*illustration*) on the wall. On "a real proof", the `f_pos` door opens onto a room holding a short proof ending `Qed.`. The crack disappears.
- On "the assistant's own library", a hallway extends from the side of the house to a larger building labelled *Coq library*, and one room's furniture is shown coming from there (*lemma from the library*).

### S2-2 · Generating a skeleton
**VO:** The realize command writes the skeleton. You give it three things. A driver made for realizations, with dash capital D. The theory, with dash capital T, named by its path in Why3's library, such as int dot Int. And a target directory, with dash o. Why3 looks the theory up in its library; for a theory stored elsewhere, add that folder with dash capital L. The file's name comes from the theory's name. What you get is a script in which every symbol and every axiom has its place, and every place is waiting for you.

*Animation, slide S2-2 · Generating a skeleton*
- **The device: an umbrella frame without its canopy.** A mono card at the top writes the command (*example*): `$ why3 realize -D …/prover-realize.drv -T env_path.theory_name -o target/dir/`, each option underlined as it is named. A side legend lists the four options: `-D` driver, `-T` theory, `-o` output directory, `-F` input format, and below it `-L` adds a folder to the library path.
- On "the skeleton", a bare umbrella frame opens beneath the card: one rib per declaration of the small theory, each rib tipped with a name (`f`, `f_pos`, `double`, `double_f`, `f_ne`).
- On "the file's name comes from the theory's name", a small file tab hangs from the handle: `int.Int` ⇒ a file named after `Int` (*illustration*).
- On "every place is waiting for you", the empty spaces between ribs glow faintly; one panel of canopy is shown being stretched into place by a hand (*a proof*), and the rest stay open.

### S2-3 · Running it again
**VO:** Run the command again, on a directory that already holds the file, and Why3 doesn't overwrite it. It reads the old file, picks out the parts it assumes you wrote, generates everything else afresh, and merges your parts into the new file. So when the theory gains a lemma, the realization gains an empty slot for it, and the proofs you already wrote stay where they were. Which parts count as yours depends on the assistant; each one has its own rules, and we'll go through them.

*Animation, slide S2-3 · Running it again*
- **The device: a loose-leaf ring binder.** A binder lies open: printed pages (*generated*) interleaved with handwritten ones (*yours*), the handwriting warm white, the print grey-green.
- On "reads the old file", the rings snap open and the pages lift off and fan out on a table; the handwritten pages slide to one side in a neat stack, and the old printed pages drop away.
- On "generates everything else afresh", a fresh set of printed pages, newly punched, drops onto the rings, with one extra printed page in the middle, *new lemma*, followed by a blank leaf.
- On "merges your parts", the handwritten pages are clipped back onto the rings, each beside the printed page it followed before. The rings close and the binder shuts; on its spine label, *realization, regenerated*.

### S2-4 · Nothing watches the theory
**VO:** One thing Why3 does not do for you: it doesn't track which realization depends on which theory. Change a theory, and its realization is quietly out of date. Nothing warns you. That bookkeeping is up to you, and a Makefile is the usual answer: a rule that regenerates the realization, and checks it again, whenever the theory's file changes.

*Animation, slide S2-4 · Nothing watches the theory*
- **The device: a sundial with an inked shadow.** A sundial lies flat; a sun (labelled *theory*) stands to the left, and the gnomon's real shadow falls across the dial. Someone has inked a copy of the shadow onto the dial face (labelled *realization*); at first the ink and the real shadow coincide.
- On "change a theory", the sun moves along its arc; the real shadow swings round, and the inked line stays where it was. The gap between them widens; nothing on the dial reacts.
- On "a Makefile", a small mono card appears at the right (*illustration*):
  ```
  T.v: theories/t.mlw
  	why3 realize -D coq-realize.drv -T t.T -o .
  	coqc T.v
  ```
  On "whenever the theory's file changes", the sun moves again and this time the ink fades and redraws along the new shadow.

### S2-5 · Using a realization
**VO:** Once a theory is realized, Why3 should stop restating it. When it prints a goal for that assistant, it leaves out the theory's declarations and writes one line that loads your realization instead. To make that happen, you tell the driver. In the driver's block for that theory, add a meta called realized underscore theory. Its first argument is the theory's name in Why3. The second is optional: if it isn't empty, it is the name the generated scripts use for the realization, for when the default name doesn't suit the assistant.

*Animation, slide S2-5 · Using a realization*
- **The device: a roller blind.** A task sent to Coq (*illustration*) fills the right of the board: a header, then a dozen lines declaring the theory's symbols and axioms, then the goal at the bottom.
- On "you tell the driver", the driver snippet writes on the left (*example*):
  ```
  theory env_path.theory_name
    meta "realized_theory" "env_path.theory_name", "optional_naming"
  end
  ```
  The two arguments are bracketed below: *name in Why3*, *name in scripts (optional)*.
- On "leaves out the theory's declarations", the dozen declaration lines roll up into the blind's roller like a window blind snapping up, leaving a single line on the roller's bar: `Require Import env_path.theory_name.` (*illustration*). The goal slides up beneath it.
- **The effect:** `shine`. On "loads your realization", one glint travels the length of that single line, left to right, and is gone: the theory is now realized, not restated.

### S2-6 · Shipping realizations
**VO:** Editing your installed driver works on your own machine, but it doesn't travel. To give realizations to other people, ship two small files with them. A driver that holds only the realized theory metas. And a configuration file that says where everything is: the folder of theories to add to the load path; for the Coq prover, the option that maps the compiled files to a logical name, and that extra driver; and the same mapping for each editor, CoqIDE and Proof General. Your users pass it to Why3 with dash dash extra dash config. Why3's own standard library comes with ready-made Coq realizations, in the opam package why3 dash coq.

*Animation, slide S2-6 · Shipping realizations*
- **The device: a flight case with foam cut-outs.** A hard case opens. Its foam has two cut-outs, shaped like file icons: *meta.drv* and *realizations.conf* (*illustration* names).
- On "A driver that holds only the realized theory metas", the driver card drops into its cut-out, showing only `meta "realized_theory" …` lines.
- On "a configuration file", the config card drops in and its text unrolls above the case, each part lighting as it is named (*example*, with the printed wrap joined):
  ```
  [main]
  loadpath="path/to/theories"
  [prover_modifiers]
  name="Coq"
  option="-R path/to/vo/files Logical_directory"
  driver="path/to/file/with/meta.drv"
  [editor_modifiers coqide]
  option="-R path/to/vo/files Logical_directory"
  [editor_modifiers proofgeneral-coq]
  option="--eval \"(setq coq-load-path (cons '(\\\"path/to/vo/files\\\" \\\"Logical_directory\\\") coq-load-path))\""
  ```
  The `-R path/to/vo/files Logical_directory` pair glows in all three places, the third time inside the Emacs Lisp.
- On "dash dash extra dash config", the case closes and latches; a shipping label prints on its lid: `$ why3 --extra-config realizations.conf ide …`.
- On "why3 dash coq", a second, smaller case sits beside it, already labelled `opam install why3-coq`.

---

## S3. Inside a generated Coq script (~3.8 min)

### S3-1 · Empty lines are the seams
**VO:** Coq, now called Rocq, has the most detailed rules. Why3 writes a script for a goal, or for a theory being realized, and when it reads one back, it cuts it into blocks at the empty lines. That's all it uses to tell one block from the next. So two habits matter. Never remove the empty lines around a block Why3 generated. And never add an empty line inside one: the block breaks in two, and Why3 no longer knows what the second half belongs to.

*Animation, slide S3-1 · Empty lines are the seams*
- The *three assistants* panel of the folding screen brightens.
- **The device: a freight train.** The generated script for the small theory (*illustration*) is laid out as a train of freight cars on a track, one car per block, each car's side printed with its block's first lines. The couplings between cars are the empty lines, drawn as short gaps with a link.
- On "cuts it into blocks", the couplings unhook one after another and the cars separate a little, each now a separate unit.
- On "never remove the empty lines", two cars are pushed together until their coupling disappears; they merge into one long car with two labels, and a red outline marks it as unreadable.
- **The effect:** `zigzag`. On "never add an empty line inside one", the `double_f` car kinks in the middle along a zigzag fault line and breaks into two shorter cars: the first holds the statement and half the proof, the second holds the rest, with a grey *?* on its side: *whose is this?*

### S3-2 · What Why3 owns
**VO:** The first block is the header. It starts with a comment saying the file is generated, and it loads the libraries the driver asks for. Any change you make there is lost the next time Why3 regenerates the file. Next come the theory's abstract symbols, declared with Parameter, and its axioms, declared with Axiom. Why3 assumes every Parameter and every Axiom came from an earlier run, so don't add your own: they would be lost too. Then each definition of a function or an inductive type, in a block that starts with the comment Why3 assumption. Keep that comment. Without it, Why3 treats the definition as one of yours.

*Animation, slide S3-2 · What Why3 owns*
- **The device: a tackle box with three cantilever trays.** The box opens and its trays fan out on their arms. Each tray holds one kind of generated block, as lures in grey-green compartments, each lure's tag carrying its lines:
  - top tray, *header*: `(* This file is generated by Why3's Coq driver *)` then three `Require` lines (*example*);
  - middle tray, *declarations*: `Parameter f : Z -> Z.` and `Axiom f_pos : forall x:Z, (0 < f x)%Z.` (*illustration*);
  - bottom tray, *definitions*: `(* Why3 assumption *)` above `Definition double (x:Z) : Z := (2 * x)%Z.`
- **The effect:** `filmBurn`. On "any change you make there is lost", a pencilled line, `Require Import Lia.`, appears in warm white on a tag in the top tray; on "regenerates", it browns, curls and burns out like an overheated frame of film, leaving the printed lines untouched.
- On "don't add your own", a fourth lure, `Axiom my_shortcut …`, is dropped into the middle tray; it goes amber, the box closes and reopens, and it simply isn't there.
- On "keep that comment", the `(* Why3 assumption *)` line glows green. On "without it", the comment is wiped off; the `double` lure lifts out of the box into a side tray labelled *yours*.

### S3-3 · What you own
**VO:** Goals, and symbols to be realized, start with the comment Why3 goal, then the statement. Your proof goes right after the statement, and Why3 takes your part to run up to Qed, Admitted, Save or Defined, whichever comes first. For a definition, you may replace the statement with a Notation, pointing it at a symbol Coq already has. Variable and Hypothesis are recognized and kept, so you can realize a theory while some of its symbols and axioms stay abstract. And every other block, such as an extra import or a helper lemma, is kept as yours, in its place among the generated blocks.

*Animation, slide S3-3 · What you own*
- **The device: a tape dispenser with four teeth.** A goal block (*illustration*) writes on a card: `(* Why3 goal *)` in green, then `Theorem double_f : forall x:Z, (0 < double (f x))%Z.`
- On "your proof goes right after the statement", a roll of tape in warm white unrolls below the statement, carrying the proof lines (`Proof.`, `intros x.`, `unfold double.`, …).
- On "whichever comes first", the dispenser's cutting edge is shown with four teeth labelled `Qed`, `Admitted`, `Save`, `Defined`. The tape is pulled across them; it parts at the first terminator it reaches, here `Qed.`, and the cut piece is labelled *your part*.
- On "a Notation", a second small card shows a realized definition whose statement is replaced: `Notation f := my_library_f.` (*illustration*).
- On "Variable and Hypothesis", a card `Variable g : Z -> Z.` / `Hypothesis g_pos : …` gets a green *kept* tick.
- On "every other block", a helper lemma card slides into the gap between two goal blocks and is pinned there; the cards around it shuffle once and it keeps its place between the same two neighbours.

### S3-4 · Pause: what survives?
**VO:** Here's a realization you've worked on. You made four edits. One: a Require Import line, added to the header. Two: a new Axiom, written among the generated ones. Three: a proof after a Why3 goal statement, ending in Qed. Four: a helper lemma in a block of its own, with empty lines around it. Then the theory changes, and you regenerate. Which of your edits are still there? Pause and decide. <gap 4>

*Animation, slide S3-4 · Pause*
- The whole script (*illustration*, seven blocks) is shown small, with the four edits picked out in warm white and numbered in circles 1–4 in the margin. The question sits above: *Regenerate. Which edits survive?*
- The countdown ring runs at the lower right. Nothing else moves.

### S3-5 · Answer
**VO:** Three and four survive. The proof is still after its statement, and the helper lemma still sits between the same two goals. One and two are gone. The header is always regenerated, and Why3 assumes every Axiom is one it wrote itself, so your extra one is dropped. If you need that import, put it in a block of its own, just after the header, and it will be kept.

*Animation, slide S3-5 · Answer*
- **The device: a winnowing basket.** The four numbered edits sit in a wide, shallow basket as four grains, each labelled 1–4.
- On "three and four survive", the basket tosses once; grains 3 and 4 fall back into it, heavy and gold, and settle into the regenerated script at their old places.
- On "one and two are gone", grains 1 and 2 are light husks: on the toss they drift off to the left on the air and are gone.
- On "a block of its own", a new grain labelled `Require Import Lia.` is placed in the basket inside its own small husk-free shell (*own block*), and the next toss keeps it.
- Checked by `check/part16-coq.py`.

### S3-6 · Pause: a Qed in a comment
**VO:** One more trap. Why3's reader for Coq scripts is simple, and it knows very little about comments. Here's a proof with a note in the middle: use f underscore pos, then Qed. Where does Why3 think your proof ends? Pause and find it. <gap 4>

*Animation, slide S3-6 · Pause*
- The goal block for `f_ne` (*illustration*) is shown at full size:
  ```
  (* Why3 goal *)
  Theorem f_ne : forall x:Z, f x <> 0%Z.
  Proof.
  intros x.
  (* use f_pos, then Qed. *)
  pose proof (f_pos x).
  omega.
  Qed.
  ```
  The question sits above: *Where does Why3 think your proof ends?* The countdown ring runs. Nothing else moves.

### S3-7 · Answer
**VO:** At the Qed inside the comment. Why3 looks for the first Qed, Admitted, Save or Defined, and it finds one in your note, so the tactics after it are no longer part of your proof, as Why3 sees it. The fix is easy: keep those four words out of comments inside proofs. Write "then close" instead, and the whole proof is read as one.

*Animation, slide S3-7 · Answer*
- **The effect:** `fisheye`. On "at the Qed inside the comment", a lens bulges over the comment line; `Qed.` swells in the middle of it while everything else curves away to the edges. This is the reader's eye: it sees the word, not the comment around it.
- On "no longer part of your proof", the lens relaxes. A bracket labelled *your part, as Why3 reads it* ends at the comment's `Qed.`; the four lines after it (the comment's close, `pose proof (f_pos x).`, `omega.`, `Qed.`) turn amber and slide a little to the right, outside the bracket.
- On "write 'then close' instead", the comment's text retypes to `(* use f_pos, then close *)`; the bracket stretches down to the real `Qed.` and the amber lines turn back to warm white.
- Checked by `check/part16-coq.py` (naive and comment-aware readers compared).

---

## S4. Isabelle (~2.3 min)

### S4-1 · Two files per goal
**VO:** With Isabelle, the split is between two files. What Why3 generates from theories and goals is stored in its own XML format, and you never edit it. Your proofs go in a second file with the same name and the extension dot thy, an Isabelle theory. That's the file Tools, Edit opens. To set it up, install Isabelle before compiling Why3, and then register Why3's Isabelle component in Isabelle's components file. Why3 1.9 lists only two releases as supported, Isabelle 2018 and Isabelle 2019, so check which ones your own Why3 supports.

*Animation, slide S4-1 · Two files per goal*
- **The device: a ship in a bottle, beside an open notebook.** On the left, a corked bottle with a tiny ship inside; the bottle is labelled `f.xml` (*illustration*), and its glass is printed with faint XML tags. A small sign reads *generated: do not edit*. On "never edit it", a hand reaches for the cork and stops; the cork stays in.
- On the right, an open notebook labelled `f.thy` fills with warm-white handwriting: `why3_vc …` and a proof line.
- On "Tools, Edit opens", a line runs from the menu card *Tools ▸ Edit* to the notebook, not the bottle.
- On "install Isabelle before compiling Why3", a two-step strip writes at the bottom: *1. install Isabelle* → *2. build Why3* → *3. register Why3's Isabelle component*.
- On "Isabelle 2018 and Isabelle 2019", a small dated tag hangs from the notebook: *Why3 1.9 lists: Isabelle2018, Isabelle2019*, in amber.

### S4-2 · Editing in jEdit
**VO:** The most convenient way to write those proofs is Isabelle's jEdit interface in server mode. Start it once, before Why3's graphical tool, with isabelle why3 underscore jedit. After that, each Tools, Edit sends the file to the jEdit window that's already open. When the proof is done, close the buffer, usually with Control W, and the edited proof goes back to Why3.

*Animation, slide S4-2 · Editing in jEdit*
- **The device: a chairlift between two stations.** The left station is labelled *Why3 IDE*, the right *jEdit (server mode)*. A cable runs between them with one empty chair.
- On "start it once", a mono card at the right station types `$ isabelle why3_jedit` and the station's lights come on; the cable starts turning.
- On "each Tools, Edit", the `.thy` notebook is set on a chair at the left station and rides up the cable to jEdit, where it opens.
- On "close the buffer", the right station's bell rings once under a sign reading *close buffer (Ctrl W)*; the notebook, now with a finished proof, rides back down to Why3. The goal chip at the left station turns green.

### S4-3 · One server for every replay
**VO:** Replaying is the slow part. Normally, each proof obligation starts a fresh Isabelle process: a heavyweight Java and Scala runtime, plus PolyML, plus a heap image to load. That can take several seconds, for every single goal. Since the 2018 release, Isabelle can run as a server instead. Start the server once, in the background, with isabelle server. Then start Why3's graphical tool through the wrapper, isabelle use underscore server, followed by why3 ide and your file. Every replay connects to the same running server.

*Animation, slide S4-3 · One server for every replay*
- On "normally", a row of six goal chips each inflates its own small grey bubble labelled *Java/Scala + PolyML + heap*; each takes a visible moment to swell (a small *several s* readout ticks under each), runs the proof, then pops. The row's total time tallies at the end: *6 × several s* (*illustration*).
- **The effect:** `sphere`. On "run as a server", the bubbles are gone and one large globe forms in the centre and stays, turning slowly, labelled *Isabelle server*. On "every replay connects", the six chips each dock onto the globe's surface in turn, briefly, and turn green; the globe never pops.
- A command card writes below (*example*):
  ```
  $ isabelle server &
  $ isabelle use_server why3 ide <your file>
  ```

### S4-4 · A realization in Isabelle
**VO:** A realization in Isabelle is a theory file with a fixed shape. For a Why3 file f, it's a theory called Why3 underscore f that imports Why3 underscore Setup. Inside, why3 underscore open names the generated XML for the theory you're realizing. Then each obligation is a why3 underscore vc with its proof, either on the following lines or with by on the same line. And why3 underscore end closes it.

*Animation, slide S4-4 · A realization in Isabelle*
- **The device: an espalier.** A fruit tree trained flat against a wall on horizontal wires. The trunk is the theory header, written on a label at its base:
  ```
  theory Why3_f
  imports Why3_Setup
  begin
  ```
- On "why3 underscore open", the first wire is strung: `why3_open "f/T.xml"`.
- On "each obligation", branches are tied out along the wires one at a time, each labelled `why3_vc <lemma>`. The first carries its proof as a hanging cluster of lines (`<proof>`); the second carries a single fruit labelled `by <proof>`.
- On "why3 underscore end", the top wire is tied off with a tag `why3_end`, and `end` closes the theory at the top.
- A small amber note in the corner: *the template's `section {* … *}` title uses syntax newer Isabelle releases deprecate* (*the template is shown without that line*).

---

## S5. PVS (~2.0 min)

### S5-1 · Chunks and markers
**VO:** PVS works by chunks. Why3 1.9 lists PVS version 6.0 as supported. When Why3 regenerates a PVS file, it cuts the old version into chunks at the blank lines. A chunk that belongs to Why3 starts with a comment: percent, Why3, and the name of the declaration. Percent Why3 f, then f of x, an int, returning an int. Every other chunk is yours.

*Animation, slide S5-1 · Chunks and markers*
- **The device: a sliced loaf with toothpick flags.** A PVS file (*illustration*) is shown as a loaf of bread; on "cuts the old version into chunks", it slices at each blank line into five slices, each slice's face printed with its chunk.
- On "a chunk that belongs to Why3", small toothpick flags pop up from three slices, each flag printed in green with its marker: `% Why3 t`, `% Why3 f`, `% Why3 f_pos`.
- On "percent Why3 f", that slice turns face-on and enlarges (*example*):
  ```
  % Why3 f
  f(x: int) : int
  ```
- On "every other chunk is yours", the two unflagged slices get a warm-white crust: *user chunks*.
- A small dated tag at the corner: *Why3 1.9 lists: PVS 6.0*, in amber.

### S5-2 · What you may change
**VO:** You may make three kinds of change. You can define an uninterpreted type, function or predicate by adding an equals sign and a right-hand side. On the next run, the left side is regenerated and your right side is printed back exactly as you wrote it, so don't rename the arguments: the right side would then use names that no longer exist. You may add the keyword MACRO, and it's kept. You can turn an axiom into a lemma, replacing AXIOM with LEMMA or THEOREM, and then prove it. And you can insert anything between generated declarations, as long as it has blank lines around it. Whatever Why3 can't merge, it appends at the end of the file, commented out.

*Animation, slide S5-2 · What you may change*
- **The device: a page of sheet music with a player's additions.** The PVS file is drawn as printed staves (generated, grey-green), one stave per chunk.
- On "adding an equals sign", the `f` stave gains a handwritten continuation after its printed opening: `f(x: int) : int` (printed) ` = x * x + 1` (handwritten). On "the left side is regenerated", the printed half is reprinted fresh; the handwritten half is copied over exactly.
- On "don't rename the arguments", the printed half shows `x` while the handwritten half reads `y * y + 1`; the `y`s turn red: *unbound*.
- On "MACRO", a small printed word slots in before the `=` and stays on the next reprint.
- On "AXIOM with LEMMA", on the `f_pos` stave the printed word `AXIOM` is crossed through and `LEMMA` written above it; on reprint, `LEMMA` remains.
- On "insert anything between", a whole handwritten stave, `sq_pos: LEMMA FORALL (x: int): x * x >= 0`, is pasted between two printed ones with a margin of blank paper above and below.
- On "appends at the end of the file, commented out", one printed stave whose name has left the theory slides to the bottom of the page and greys, every line now starting `% `.
- Checked by `check/part16-pvs.py`.

### S5-3 · Pause: the line that looked like a comment
**VO:** Suppose you tidy the file, and delete a line that looks like a mere comment: percent Why3 f, just above your definition of f. What does the next regeneration produce? Pause and think it through. <gap 4>

*Animation, slide S5-3 · Pause*
- The `f` chunk, with its handwritten definition, is shown with its marker line struck through (*illustration*):
  ```
  % Why3 f        ← deleted
  f(x: int) : int = x * x + 1
  ```
  The question sits above: *Regenerate. What do you get?* The countdown ring runs. Nothing else moves.

### S5-4 · Answer
**VO:** Two declarations of f. Without its marker, your chunk is no longer Why3's: it's a user chunk, kept as it is, definition and all. And since the theory still declares f, Why3 generates a fresh, bare declaration as well. PVS now sees f declared twice. Those percent Why3 lines aren't decoration: they're how Why3 recognizes its own chunks.

*Animation, slide S5-4 · Answer*
- **The device: a double exposure.** A photograph of the regenerated file develops in a tray. On "two declarations of f", the `f` chunk prints twice, slightly offset like a double-exposed frame: once as `f(x: int) : int = x * x + 1` (your chunk, warm white) and once as `% Why3 f` / `f(x: int) : int` (regenerated, green).
- On "a user chunk", the warm-white copy gets the *user chunk* crust from before; on "a fresh, bare declaration", the green copy's flag pops up.
- On "declared twice", the two images separate fully and a red *duplicate declaration of f* label joins them.
- Checked by `check/part16-pvs.py`.

---

## S6. The rest of the toolbox (~2.4 min)

### S6-1 · Editor modes
**VO:** A few smaller tools come with Why3. For writing Why M L itself, there's a mode for Emacs, in a file called why3 dot el, and configuration files for Vim. Both are in Why3's shared data directory; ask Why3 where that is with why3 dash dash print dash datadir. If you installed with opam, the Emacs mode is in opam's shared Emacs folder instead, and the opam package user dash setup can connect Emacs and opam for you.

*Animation, slide S6-1 · Editor modes*
- The *toolbox* panel of the folding screen brightens.
- **The device: a pair of tinted spectacles.** A plain grey WhyML snippet (*illustration*: `let f (x: int) : int requires { x > 0 } ensures { result > x } = x + 1`) sits on the board. A pair of spectacles lowers in front of it; through the left lens, labelled *Emacs: why3.el*, the keywords turn green, the contract blue and the numbers amber; through the right lens, labelled *Vim*, the same colours appear.
- On "print dash datadir", a command card writes: `$ why3 --print-datadir`, and its answer prints below as a small folder icon labelled *shared data directory* (no path shown).
- On "opam", a second card: *opam: Emacs mode in opam's shared Emacs folder; package `user-setup` wires Emacs to opam*.

### S6-2 · Shell completion
**VO:** The same data directory holds completion files for bash and zsh, so the Tab key can finish Why3's commands and options for you. For bash, install it from Why3's sources with sudo make install dash bash, or copy the bash file from the data directory into your system's completion folder.

*Animation, slide S6-2 · Shell completion*
- **The device: a shoehorn.** A prompt reads `$ why3 rea` with the cursor after it. A shoehorn labelled *Tab* slides in behind the word, and the rest of it, `lize`, slips on smoothly: `$ why3 realize`. Again with `$ why3 realize --dr` ⇒ `--driver`.
- On "for bash", two command cards write (*example*):
  ```
  $ sudo make install-bash
  $ sudo /usr/bin/install -c `why3 --print-datadir`/bash/why3 /etc/bash_completion.d
  ```
  with small tags *from Why3's sources* and *or copy it directly*. A third tag reads *zsh: file in the same data directory*.

### S6-3 · An experimental invariant finder
**VO:** Why3 can also try to find loop invariants by itself, using abstract interpretation. This is experimental, still work in progress, and it isn't built by default. It needs three OCaml libraries: apron and camllib, both from opam, and fixpoint, built from its own sources. Then configure Why3 with dash dash enable dash infer, and check the summary at the end: it should say invariant inference, yes. Once built, you turn it on with the debug flag infer colon loop, or the infer attribute on a function.

*Animation, slide S6-3 · An experimental invariant finder*
- **The device: an incubator.** A small glass incubator with a warm light, labelled *invariant inference (experimental)*. Three eggs sit on its tray, labelled `apron`, `camllib`, `fixpoint`.
- On "from opam", the first two eggs get a small green tag *opam*. On "built from its own sources", the third gets a tag *build from source* (no address shown).
- On "configure Why3", a command card writes `$ ./configure --enable-infer`, and the incubator's light switches on. Its display prints the summary (*example output*):
  ```
  Components
      Invariant inference(exp): yes
  ```
  with `yes` highlighted in green.
- On "turn it on", two small switches on the incubator's side light up, labelled `--debug=infer:loop` and `let f [@infer] …`.

### S6-4 · Attributes, metas and debug flags
**VO:** Last, three lists of names you'll meet in Why3 files and commands. Attributes, written in square brackets with an at sign, steer the tools. Some guide splitting and induction, some switch how verification conditions are generated, like vc colon sp and vc colon wp, and some tell extraction what to do. Two are for Why3's own use and must never be written by hand: vc colon annotation, and vc colon white underscore box. Metas are declarations read by drivers and transformations, and realized underscore theory is one of them. Debug flags turn on extra output, and why3 dash dash list dash debug dash flags prints them all. Many of these names are listed with no description, so that command, and the code that uses them, are the best guide.

*Animation, slide S6-4 · Attributes, metas and debug flags*
- **The effect:** `rainFall`, sparse. Three shallow ponds lie across the bottom of the board, each with a small reed-stake sign: *attributes*, *metas*, *debug flags*. Rain falls from the top, and each drop carries a name in mono; as it lands, it settles into its pond and floats there as a small label, with a ripple.
- On "attributes", drops land in the first pond, clustering into small rafts by purpose: *splitting and induction* (`case_split`, `stop_split`, `induction`, `rewrite`), *VC generation* (`vc:sp`, `vc:wp`, `vc:divergent`, `vc:keep_precondition`), *extraction and code* (`extraction:*`, `java:*`, `cfg:stackify`, `cfg:subregion_analysis`), *other* (`model_trace`, `infer`, `inline:trivial`).
- On "never be written by hand", two drops, `vc:annotation` and `vc:white_box`, land in the first pond and stay ringed in red with a small *internal* tag.
- On "metas", drops land in the second pond: `compute_max_steps`, `keep:literal`, `realized_theory` (glowing green, a callback to S2-5), `rewrite`, `rewrite_def`, `vc:proved_wf` (tag: *declares a well-founded relation's proof*).
- On "debug flags", drops land in the third pond: `infer:loop`, `infer:print_ai_result`, `infer:print_cfg`, `print:inferred_invs`, `print:domains_loop`, `stack_trace`, and a command card writes above it: `$ why3 --list-debug-flags`.
- On "listed with no description", the names that have none dim slightly, leaving the described ones bright.
- The rain stops when the narration ends; the ponds stay.

---

## S7. Close (~0.5 min)

### S7-1 · Sail and oars
**VO:** So when automation runs out, the goal isn't lost. You write the proof in an assistant, and from then on Why3 replays it like any other. Realizations go further, replacing trust in axioms with definitions and proofs. And each assistant's files follow a few simple rules: empty lines, marker comments, and a few words kept out of the wrong places. Keep to them, and your hand-written proofs survive every regeneration.

*Animation, slide S7-1 · Sail and oars*
- **Callback: the dinghy** (S0-1). The dinghy sails again, sail full, with the oars shipped along its sides. The chip on the bow is green.
- On "realizations", the dollhouse's open doors (S2-1) show briefly as a small inset in the sail; on "empty lines, marker comments", the train's couplings (S3-1) and a toothpick flag (S5-1) flick past as small icons along the hull.
- **Callback: the folding screen** (S0-2) stands behind, all four panels lit; on "every regeneration" it folds shut, panel by panel, and the title *When Automation Runs Out* fades.

---

**Storyboard notes (2026-12-16)**

- **Files.** In `part16/video/src`:
  - `script.mjs` (TITLE *When Automation Runs Out*, SLUG `why3-guide-part16`, 8 chapters), with the narration in `script/p1.mjs` (chapters 0–2) and `script/p2.mjs` (chapters 3–7);
  - `model.ts`: the scripts and the shipping configuration shown on screen, with the rules of `check/part16-*.py` asserted on them at load (seven blocks in the pause script, the user part running to the first terminator, four lines left over after the `Qed` in the comment, the reworded comment fixing it, the same directory pair in three places, three Why3 chunks and two user chunks). All three `check/part16-*.py` scripts were re-run and pass (27, 14 and 17 checks);
  - `scenes/_shared.tsx` (folding screen, dinghy, scripts coloured by owner, terms and tags), `a.tsx` (S0001–S0103), `b.tsx` (S0201–S0206), `c.tsx` (S0301–S0307), `d.tsx` (S0401–S0504), `e.tsx` (S0601–S0701), `index.ts` and `thumb.tsx` (the becalmed dinghy with its oars out, beside the title).
  - `tools/meta.mjs` has the spoken-to-written caption forms (checked by printing them; `meta.mjs` itself was not run).
  - Storyboard page: `part16/storyboard/index.html`, with its stills in `part16/storyboard/stills/`.
- **Size.** 31 scenes, 224 stills (one per cue plus each scene's end). Narration is estimated at 17:48 including the three 4 s pauses; with gaps and chapter bumpers the timeline is **18:20** (from the text at 13.5 characters a second, no audio). That is slightly over the 18 min ceiling. Nothing in Appendix A was cut to get under it.
- **Narration changes:**
  - Tightened by about a minute across most scenes. The outline's text with its spoken forms came to 18:48 of narration.
  - S2-1 is corrected. "If one axiom is wrong, the theory is inconsistent" became "if they contradict each other", because a false axiom alone doesn't make a theory inconsistent. "Some of its axioms … all of them" is recast to match.
  - S3-1 says Why3 cuts the script "for a goal or a theory being realized" in one sentence. S4-3 drops "heavyweight", and S6-3 drops "still work in progress"; the second stays on screen.
  - S5-2 and S4-1 are shortened, with the points unchanged.
  - Spoken forms such as "Q E D", "P V S", "Coq I-D-E", "why3 underscore v c", "percent Why3" and "v c colon s p" are mapped back for captions.
- **Deviations from the animation blocks:**
  - S0-1: the question marks appear beside the prover names on the sail, so the slack sail says why.
  - S1-2: the Coq hook also has a faint line to the default hat, behind its own hat. The default hat is dim until it is named.
  - S1-3: the jars stand at different heights, so the starter can pour.
  - S2-1: the proof room's script is a worked illustration (`x * x + 1` is positive, by the library lemma `Z.square_nonneg`). That lemma is the furniture that arrives from the library.
  - S2-2: the canopy panel that gets stretched is between `f` and `f_pos`.
  - S2-5: the card has a *Before / After* line, because the driver snippet only arrives later in the narration.
  - S3-1: the script's text stands under the train at first, with its empty lines marked, so the couplings read as empty lines. The car that breaks is a large copy of `double_f` below the train.
  - S3-3: the realized-definition card also shows the struck-out statement that the `Notation` replaces.
  - S3-5: husks 1 and 2 rise with the toss, hang, and drift off on "one and two are gone".
  - S4-4: the assembled `.thy` file builds beside the tree, tagged *shortened*, since the tree grows upward and the file reads downward. The proof cluster is `<proof> …`.
  - S5-2: `LEMMA` is written under the crossed-out `AXIOM`, not above it, where it would cover the marker line. A chunk `g` is the one that gets commented out at the end.
  - S6-4: the ponds are rounded pools. `vc:proved_wf` carries its tag as a caption below it. Names with no description dim, except `realized_theory`, which keeps its glow.
  - S7-1: the three rules sit on the water under the hull, not along it, where the shipped oar lies.
- **Effects** (each once, with the outline's meaning):
  - `shine` S2-5, `filmBurn` S3-2, `fisheye` S3-7, `sphere` S4-3 and `rainFall` S6-4 are as planned. `rainFall` supplies the background drizzle; the named drops are DOM elements that fall and ripple.
  - `zigzag` S3-1: the effect only draws zigzag stripes and can't kink a picture. It draws the single amber fault line; the kink and the two jagged halves are CSS clip paths.
- **`series.tsx`:** no bug to work around. `Code` colours all comments grey, so the cards where ownership matters use a part-local `Script` component with Why3's markers in green, the user's lines in warm white and lost lines in amber. The Isabelle card colours `lemma` and `proof` inside the template's `<lemma>` and `<proof>` placeholders as keywords, which was left as is.

---

**Video (2026-12-17).** `out/why3-guide-part16.mp4`, 16:14, 1920×1080 at 30 fps, 8 chapters, 31 scenes. It was voiced by Clyde on eleven_v4 (about 13,286 characters). The storyboard was rebuilt at the voiced timing (224 stills). The three countdowns are silent, and only the ring moves during them. The closing line on S7-1 was re-voiced: 'automation' was misheard in the first take. No picture changes were needed. It plays from `deck/`.

## Appendix A: Coverage

Every point on this part's pages, where it is communicated, and how. V = spoken in the narration; S = on screen. Points shown in full on screen but spoken only in summary are marked S (+V summary).

| # | Point | Page | Slide | How |
|---|---|---|---|---|
| 1 | When automatic provers fail, use an interactive prover | 125 | S0-1 | V+S |
| 2 | Two phases: edit a proof script (in the assistant's editor), replay an existing script | 125 | S1-1 | V+S |
| 3 | "An example of such an interaction is given in the tutorial section" | 125 | — | *dropped*: a pointer elsewhere in the source; the video is standalone |
| 4 | Some assistants offer several editors (dedicated, or Emacs + ProofGeneral); choose in File ▸ Preferences, Editors tab | 125, 49 | S1-2 | V+S |
| 5 | Editors tab: default editor; per-prover override; Coq defaults to CoqIDE, can be switched to Emacs + Proof General | 49 | S1-2 | V+S |
| 6 | Tools ▸ Edit: automatic prover shows the file sent; interactive prover lets you add or modify the script; saved and retrievable even if the goal changed | 46–47 | S1-1 | V+S |
| 7 | Prover upgrade: for an interactive prover, copy duplicates edited scripts, upgrade-without-copy reuses them; upgraded attempts are obsolete and must be replayed | 33 | S1-3 | V+S |
| 8 | The choice is recorded per prover; discard it in Preferences | 33 | S1-3 | V+S |
| 9 | The upgrade dialog's "keep" and "remove" options | 33 | — | *dropped*: not specific to interactive provers; only upgrade and copy affect scripts |
| 10 | A realization gives definitions to uninterpreted symbols and proofs to axioms | 125 | S2-1 | V+S |
| 11 | Purpose: show an axiomatized theory consistent, and/or connect to the assistant's library | 125 | S2-1 | V+S |
| 12 | Why trust matters: an inconsistent theory proves anything | (background) | S2-1 | V+S |
| 13 | `why3 realize -D <realize driver> -T <env_path.theory> -o <dir>` | 125, 64 | S2-2 | V+S |
| 14 | Options `-D`, `-F` (input format), `-o`, `-T` | 64–65 | S2-2 | V (−F on screen only) + S |
| 15 | The theory is looked up in the environment (e.g. the standard library); `-L` for other locations | 125 | S2-2 | V+S |
| 16 | The file name is inferred from the theory name | 125 | S2-2 | V+S |
| 17 | If the file exists, Why3 extracts the parts it assumes user-edited and merges them (updates rather than overwrites) | 125, 64 | S2-3 | V+S |
| 18 | No dependency tracking between realizations and theories; a realization becomes outdated; handle it yourself, e.g. with a Makefile | 125 | S2-4 | V+S |
| 19 | A realized theory is no longer printed; the printer emits a directive to load the realization | 125 | S2-5 | V+S |
| 20 | `meta "realized_theory"` in the driver's theory section | 125–126 | S2-5 | V+S |
| 21 | First argument: theory name in Why3; second, if not empty, the name used in generated scripts | 126 | S2-5 | V+S |
| 22 | Shipping: modifying a driver doesn't scale; ship a configuration file and a driver with only the metas | 126 | S2-6 | V+S |
| 23 | The configuration file: `[main] loadpath`, `[prover_modifiers]` name/option/driver, `[editor_modifiers coqide]`, `[editor_modifiers proofgeneral-coq]` | 126 | S2-6 | S (+V summary) |
| 24 | Pass it with `why3 --extra-config` | 126 | S2-6 | V+S |
| 25 | Opam package why3-coq provides realizations of the standard library | 33 | S2-6 | V+S |
| 26 | Assistants must be installed before Why3 (when building from source); check the configure summary | 34 | S4-1 | V (Isabelle) + S |
| 27 | Coq: Why3 splits the script at empty lines; don't remove them around generated blocks or add them inside | 126 | S3-1 | V+S |
| 28 | Header: library inclusions; user changes lost; starts with `(* This file is generated by … *)` | 126 | S3-2 | V+S |
| 29 | `Parameter` and `Axiom` are assumed generated; new ones added by the user are lost | 126 | S3-2, S3-5 | V+S |
| 30 | Definitions in blocks starting `(* Why3 assumption *)`; removing it makes Why3 treat the block as user-defined | 126 | S3-2 | V+S |
| 31 | Goals and symbols to realize start with `(* Why3 goal *)`; the user fills the script after the statement | 126 | S3-3 | V+S |
| 32 | The user part extends to the first of Qed, Admitted, Save, Defined | 126 | S3-3, S3-7 | V+S |
| 33 | For definitions, the statement may be replaced by a `Notation` | 126–127 | S3-3 | V+S |
| 34 | `Variable` and `Hypothesis` are recognized and preserved, for use with Coq's Section mechanism | 127 | S3-3 | V+S |
| 35 | Any other block is preserved as a user block (imports, auxiliary lemmas), keeping its position relative to generated blocks | 127 | S3-3, S3-5 | V+S |
| 36 | The Coq parser is naive about comments: a `Qed` in a comment can confuse it | 127 | S3-6, S3-7 | V+S |
| 37 | Isabelle: generated files are in an XML format and must not be edited; proofs go in a `.thy` of the same name, opened by Tools ▸ Edit | 127 | S4-1 | V+S |
| 38 | Isabelle2018 or Isabelle2019 only | 127 | S4-1 | V+S (dated, Appendix C) |
| 39 | Isabelle installed before compiling Why3; add Why3's Isabelle component to a user or system components file | 127 | S4-1 | V+S (path not shown) |
| 40 | `isabelle why3_jedit` in server mode, started before `why3 ide` | 127 | S4-2 | V+S |
| 41 | Tools ▸ Edit transfers the file to the open jEdit; close the buffer (Control-w) to send it back | 127 | S4-2 | V+S |
| 42 | Batch replay starts a heavyweight Java/Scala + PolyML process and loads a heap per obligation: several seconds each | 128 | S4-3 | V+S |
| 43 | From Isabelle 2018: `isabelle server &`, then `isabelle use_server why3 ide <file>` | 128 | S4-3 | V+S |
| 44 | Realization `.thy` form: `theory Why3_f`, `imports Why3_Setup`, `why3_open "f/T.xml"`, `why3_vc` with a proof or `by`, `why3_end` | 128 | S4-4 | V+S |
| 45 | "See directory lib/isabelle for examples"; "examples/logic/genealogy" | 128 | — | *dropped*: distribution paths; the server command is shown with `<your file>` |
| 46 | PVS 6.0 | 128 | S5-1 | V+S (dated, Appendix C) |
| 47 | On regeneration the old file is split into chunks at blank lines | 129 | S5-1 | V+S |
| 48 | Why3 chunks are marked `% Why3 <name>`; other chunks are user declarations | 129 | S5-1 | V+S |
| 49 | Removing `% Why3 f` gives two declarations of f | 129 | S5-3, S5-4 | V+S |
| 50 | Allowed: give a definition by adding `=` and a right-hand side; LHS regenerated, RHS reprinted as is; don't rename arguments; MACRO kept | 129 | S5-2 | V+S |
| 51 | Allowed: AXIOM → LEMMA or THEOREM | 129 | S5-2 | V+S |
| 52 | Allowed: insert anything between generated declarations (a lemma, a definition, IMPORTING), surrounded by blank lines | 129 | S5-2 | V+S |
| 53 | Chunks that can't be merged are appended at the end, in comments | 129 | S5-2 | V+S |
| 54 | Emacs mode `why3.el`, in the shared data directory (`why3 --print-datadir`); under opam, in opam's shared Emacs folder | 34 | S6-1 | V+S |
| 55 | The sample `.emacs` code that locates and loads the mode | 34 | — | *dropped*: a configuration listing with a file-name slip (Appendix C); the video says where the mode is and which command finds the directory |
| 56 | Opam package `user-setup` sets up Emacs with opam | 34 | S6-1 | V+S |
| 57 | Vim configuration files in the data directory | 34 | S6-1 | V+S |
| 58 | Completion files for bash and zsh in the data directory; `sudo make install-bash` or install the file into the completion folder | 34–35 | S6-2 | V+S |
| 59 | infer-loop: abstract interpretation for loop invariants; work in progress, limited | 35 | S6-3 | V+S |
| 60 | Dependencies apron, camllib (opam), fixpoint (from source) | 35 | S6-3 | V+S |
| 61 | fixpoint's build commands (svn checkout, Makefile.config, make all, make install) | 35 | — | *dropped*: the svn address no longer works (Appendix C); the video says "built from its own sources" |
| 62 | `./configure --enable-infer`; the summary line "Invariant inference(exp): yes" | 35 | S6-3 | V+S |
| 63 | Turned on with `--debug=infer:loop` or `[@infer]` | 109 (referenced from 35) | S6-3 | V+S (one line; full use is not on this part's pages) |
| 64 | Attribute list (bare names): case_split, cfg:stackify, cfg:subregion_analysis, induction, infer, inline:trivial, model_trace, rewrite, stop_split | 177–179 | S6-4 | S (+V summary) |
| 65 | vc:annotation (added by the VC generator) and vc:white_box (internal) must never be added by hand | 179 | S6-4 | V+S |
| 66 | vc:divergent, vc:keep_precondition, vc:sp, vc:wp: what each switches | 179 | S6-4 | S (+V names sp/wp) |
| 67 | extraction:* and java:* attributes in detail | 177–179 | S6-4 | S (names only): *their details are dropped here*, by the series split; they belong to the extraction part |
| 68 | Meta list: compute_max_steps, keep:literal, realized_theory, rewrite, rewrite_def, vc:proved_wf (declares a well-foundedness proof) | 180 | S6-4 | S (+V summary, realized_theory spoken) |
| 69 | `why3 --list-debug-flags`; flags infer:loop, infer:print_ai_result, infer:print_cfg, print:inferred_invs, print:domains_loop, stack_trace | 180 | S6-4 | V+S |
| 70 | realize appears in the command list as "Generate the skeleton of an interactive proof" | 36 | S2-2 | V ("writes the skeleton") |

**70 rows; 6 dropped** (rows 3, 9, 45, 55, 61, and the detail of row 67), each for a reason given: a cross-reference that would break standalone-ness, a dialog option unrelated to scripts, distribution paths, a configuration listing with a slip, a dead download address, and attributes whose detail is another part's topic in the series split. Nothing on this part's pages that changes what a viewer does is left out.

---

## Appendix B: Checks

Run with `python3 -I` from `products/why3-guide/`. All pass.

| Script | What it checks | Result |
|---|---|---|
| `check/part16-coq.py` | A model of the Coq rules as written: blocks split at empty lines; the four generated kinds (header, Parameter/Axiom, `(* Why3 assumption *)`, `(* Why3 goal *)`) and user blocks; regeneration that drops header edits and new Axioms, keeps the user part of each goal block up to the first of Qed/Admitted/Save/Defined, and keeps user blocks in place relative to the generated ones. **Pause S3-4: edits 3 and 4 survive, 1 and 2 are lost**; an import in its own block survives; regeneration is stable after merging. A definition without its `(* Why3 assumption *)` marker reads as a user block; Variable/Hypothesis blocks are kept; each of the four terminators ends the user part. **Pause S3-6: a naive reader ends the proof inside the comment, at its `Qed.`, leaving four lines outside; a comment-aware reader takes the whole proof; rewording the comment fixes it**; the same holds for Admitted, Save and Defined in a comment. An empty line inside a goal block makes an extra block, and the trailing `Admitted.` becomes a user block (S3-1). | 27 checks pass |
| `check/part16-pvs.py` | A model of the PVS rules: chunks at blank lines; `% Why3 <name>` markers; a right-hand side added to `f` is reprinted as is with a regenerated left side (also when the theory changes f's type); MACRO is kept; AXIOM turned into LEMMA or THEOREM stays; an inserted lemma keeps its place; regeneration is stable; renaming an argument leaves the RHS using a name the regenerated LHS lacks (S5-2); **pause S5-3: deleting `% Why3 f` gives two declarations of f, the old one as a user chunk and a fresh bare one**; chunks whose declaration has gone are appended at the end, commented out. | 14 checks pass |
| `check/part16-realize.py` | The shipping configuration as printed: the Proof General option wraps onto a second line in print; joined, the file parses as four sections in order; the Coq and CoqIDE options are the same `-R` pair; the Proof General option unescapes to one `--eval` argument whose Emacs Lisp `(setq coq-load-path (cons '("path/to/vo/files" "Logical_directory") coq-load-path))` is balanced and names the same pair. The `realized_theory` meta names its own theory block and takes an optional second name; the printed realize call uses `-D`, `-T`, `-o` with a realization driver. | 17 checks pass |

Not checkable without the tools: how Why3 actually parses a Coq or PVS file beyond the stated rules, what the generated header and placeholders look like in a given release, and Isabelle's behaviour. The models follow the stated rules only; scripts on screen are labelled *illustration*.

---

## Appendix C: Source notes and corrections

1. **Dated version claims.** Isabelle support is stated as "Isabelle2018 or Isabelle2019. Former or later versions are not supported", and PVS as "version 6.0". Both are years old. The video says "Why3 1.9 lists…" and tells the viewer to check their own release.
2. **Coq is now Rocq.** The source says Coq throughout. Said once in S3-1; the file conventions, CoqIDE and Proof General keep the old name, so the video then says Coq.
3. **Deprecated Isabelle syntax.** The realization template's `section {* realization of theory T *}` uses the old verbatim-text brackets, which newer Isabelle releases deprecate in favour of cartouches. The video shows the template without that line and says so in a corner note (S4-4).
4. **The Coq reader is naive about comments.** Stated by the source itself; the video turns it into a pause (S3-6) and a rule of thumb.
5. **No dependency tracking** between theories and realizations; the source suggests a Makefile. The Makefile on screen (S2-4) is an *illustration*.
6. **The shipping configuration wraps a string across two lines** with a trailing backslash; it is shown joined on one line, and the check confirms the joined text is well formed.
7. **"Coq only for the moment"**: elsewhere the source says the ability to edit proofs for interactive provers is "Coq only for the moment", which contradicts its own Isabelle and PVS support. The video follows the detailed pages.
8. **The four upgrade choices are introduced as "three options".** Only upgrade and copy matter here (S1-3).
9. **The `.emacs` snippet's prose and code disagree**: the prose says it checks for `why3.el`, the code loads `why3.elc`. The snippet is not shown (Appendix A, row 55).
10. **The fixpoint download address is dead.** The `svn://scm.gforge.inria.fr/…` service has been shut down. The video says only "built from its own sources".
11. **Many attributes and metas are listed by name only** (case_split, cfg:stackify, cfg:subregion_analysis, induction, infer, inline:trivial, model_trace, rewrite, stop_split; compute_max_steps, keep:literal, realized_theory, rewrite, rewrite_def). The video groups them by purpose and says so (S6-4).
12. **`java:constructor` is truncated** ("This attribute is used to mark functions") and `java:implements` has "coma-separated". Not shown here beyond the name family `java:*`.
13. **The session command's filters**: the installation pages say the session command can "move or copy" with filters, which its own reference does not support. Not used here.
14. **The tutorial pointer** ("an example of such an interaction is given in the tutorial section") is never named; dropped.
15. **The source never states** what happens when a `(* Why3 assumption *)` marker is removed beyond "Why3 will assume that the definition is a user-defined block". The video says only that; it does not claim a duplicate definition results.

---

## Appendix D: Devices rejected because earlier outlines used them

Grepped across the 185 `OUTLINE.md` files under `products/` (including Parts 1–11 of this series):

- **A player piano and its roll** (*What Actually Runs*) for automation versus hand work: replaced by a dinghy's sail and oars (S0-1).
- **Stained glass** (*Seen from Outside*) for regeneration keeping the user's parts: replaced by a loose-leaf ring binder (S2-3).
- **A houseplant, repotted or propagated** (too close to Part 14's tree lifted by its root ball) for upgrade versus copy: replaced by a sourdough starter (S1-3).
- **A painted facade** (*Purpose-Built*) for unproved axioms: replaced by a dollhouse with painted doors (S2-1).
- **IOUs** (Parts 6 and 10 of this series, *Logic Plus Control*, *Verified Rust*) for trusted axioms: not used.
- **A clothesline** (Part 3), **a dumbwaiter** and **a display case** (Part 7): replaced by an espalier (S4-4), a chairlift (S4-2) and a ship in a bottle (S4-1).
- **A jigsaw** (Parts 7 and 10), **a crossword** (Part 8) and **a split-flap board** (Part 7): replaced by sheet music (S5-2), a shoehorn (S6-2) and an incubator's display (S6-3).
- **A tripwire**, **a pulley** and **a marionette's strings** (*Ten Percent Right*, *Chip to Grip*, *Fewer Dimensions*) for the Makefile dependency: replaced by an inked shadow on a sundial (S2-4).
- **Care labels** (*Forward and Back*), **a sandwich** (*Purpose-Built*), **a zipper** (Part 7) and **a tiered cake stand** (Part 12's tiered cake) for the Coq block kinds: replaced by a tackle box (S3-2) and a tape dispenser (S3-3).
- **A colander** (*Room to Grow*) for what survives: replaced by a winnowing basket (S3-5).
- **A cassette** and **place cards** (*Proofs That Last*), **radio presets** (*Model-Checked Rust*) and **a pen tray** (several) for edit/replay and the editor choice: replaced by a wax cylinder (S1-1) and a hat stand (S1-2).
- **An egg carton** (*Typed and Sewn*) and **a mould** (several) for the skeleton: replaced by an umbrella frame (S2-2).
- **Allotments** (Parts 5, 9, 10, 11) and **terraces** (*Types from Types*) for sorting the toolbox names: replaced by three ponds under rain (S6-4).
- **Stage gels** and **a rehearsal script** (*Model-Checked Rust*): replaced by tinted spectacles (S6-1) and sheet music (S5-2).
- **A tape measure** (Parts 7–9): the roller blind (S2-5) is used instead.
- **Stamps** (series rule), **bookmarks** (Part 11), **tree rings**, **a seismograph** (Part 11), **ledgers** and **a drawer** (Part 1): not used.
