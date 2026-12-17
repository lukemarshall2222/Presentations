# Proofs on Record *(working title)*
### Why3 sessions in depth: what a session file holds, obsolete and detached attempts, the graphical tool's commands and preferences, replay as a nightly regression test, the smoke detector, the session command, and proof strategies from the Auto buttons to your own

*An outline for one video of the Why3 guide series, from `material/Why3-docs.pdf` (the Why3 1.9.0 manual): the graphical tool's sessions, menus, command field, shortcuts and preferences (PDF pp. 44–49), replay and the smoke detector (pp. 52–54), the session command (pp. 54–60), bench (p. 66), prover upgrades (pp. 33–34), proof strategies (pp. 174–177) and the session file's structure (pp. 180–181).*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

- **It is standalone.** It never says "the manual", "the documentation", "this chapter", a section, figure or page number, and never refers to another video. It names no people and no publications. It makes no promise of later videos. It assumes the viewer has opened Why3's graphical tool, run a prover on a goal and seen a goal go green, and it re-teaches in one line anything else it leans on: what a goal, a prover and a transformation are, and the four status chips.
- **Review only.** Why3 is not installed and is not run. Every tool output on screen is copied from the source and labelled *example output*, or written for the video and labelled *illustration*. The strategy paths, the pause answers, the replay saving rules, the smoke detector's behaviour and the illustrative session file are all checked by `check/part11-*.py` (Appendix B).
- **Dated versions are shown as dated.** The source's strategy listings name Alt-Ergo 2.3.0, CVC4 1.7, Z3 4.8.4, Eprover 2.0 and Spass 3.7; its statistics example names Alt-Ergo 2.1.0 and Coq 8.11.2. On screen they appear only inside *example output* frames, and the narration says once that the default strategies are built from whichever provers your own configuration detected. CVC4's successor is cvc5; Coq is now called Rocq ("Coq (now Rocq)" is said once).
- **Short gaps between scenes:** about 0.6 s, no end holds. Three pause beats (S1-5, S2-3, S4-4), each with the 4-second countdown ring. During a countdown only the question and its figure show, and nothing moves.
- **One animation per slide, written under its beat (*Animation, slide Sx-y*), and no device twice.** Each animation shows what the narration is on: one moving idea per slide, moving only while the narration is on it. Invented pictures (the project tree, the three edits, the ten-goal replay, the scenario goals for the strategies) are tagged *illustration*.
- **Recurring elements:**
  - **The goal-status chip** (series-wide): green check = proved (#4fb37a); amber question mark = unknown or obsolete (#e0a84a); red cross = invalid; grey clock = timeout. Here it also marks *obsolete* (amber, with the word) and *detached* (a hollow grey chip, introduced in S1-4).
  - **The tree rings**: a cross-section of a trunk with four rings, one per part of the video (*the session*, *replay*, *the session command*, *strategies*). Built in S0-2, each ring warms as its part begins (S1-1, S2-1, S3-1, S4-1), and all four are called back in S5-1.
  - **The three-goal file** `hello_proof.why` (goals G1, G2, G3; G2 split into G2.0 and G2.1): re-introduced in one line in S1-3, used for the session file and for the statistics in S3-2.
  - The countdown ring.
- **Heavy effects** (`@remotion/effects`), each used once, for one meaning:

| Effect | Slide | Meaning |
|---|---|---|
| `colorKey` | S1-4 | a detached attempt: the goal it belonged to is keyed out of the picture, and the attempt is left floating |
| `thermalVision` | S1-7 | the keyboard seen by heat: the keys a session's commands live on glow |
| `curves` | S2-5 | smoke: the whole context's tones crush dark when a negated goal is proved |
| `barrelDistortion` | S2-6 | the deep smoke test: a lens bulges inward, the negation pushed into the formula's interior |
| `pageTurn` | S3-3 | the session turned into a printed table: `latex` and `html` |
| `bevelAlpha` | S4-1 | the strategy buttons raised off the toolbar as real buttons |

  All six are this part's allotment in the series brief; none is used by Parts 1–10 of the series.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 17.5 min: 6 sections, 29 beats, about 13,750 characters of narration at about 13.5 characters a second (≈ 17.0 min), plus three 4 s pauses and about 0.6 s between scenes. The pages hold more than 18 minutes if every menu item and option is read out, so menus, shortcuts and option lists are shown on screen in full and spoken only in part (Appendix A says which). Nothing important is dropped. |
| **Assumed audience** | Someone who has used Why3's graphical tool on a small file: opened it, called a prover, seen green checks and question marks, perhaps split a goal. They now maintain a project of many goals and want proofs that survive edits, upgrades and other machines. No XML or scripting knowledge beyond a shell command and an exit code. |
| **Thesis** | A Why3 proof is not a one-off event: it is a **record**. The session file keeps every attempt with the prover, version and limits that produced it; replay turns that record into a regression test, the smoke detector checks it isn't proving things for a bad reason, the session command reads and edits it from scripts, and strategies decide what gets tried in the first place. |
| **One-line answer** | Keep the record, replay it nightly, and let a strategy do the clicking. |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **session** (the record of every transformation and proof attempt on a set of files, kept as `why3session.xml` in a session directory), **proof attempt**;
- **obsolete** (run on an earlier version of the task), **detached** (no longer attached to any task);
- **shape** (a goal's fingerprint, used to match goals after an edit);
- **replay**, **regression test**, **exit code**;
- **smoke** (a context so contradictory that anything can be proved), **top** and **deep** smoke tests;
- **strategy**, **label**, **bench**.

### Notation on screen
- Code and commands in JetBrains Mono on dark slate cards; commands start with `$`.
- XML in JetBrains Mono, tags in the series green, attribute values in amber.
- Strategy programs in JetBrains Mono, one instruction per line, labels flush left in green.
- ⇒ never ⟹; ≤ ≥ ≠ in prose. Formulas from the source are written as the source writes them (`~`, `/\`, `\/`, `->`).

---

## S0. Opening (~0.9 min)

### S0-1 · A record that has to last
**VO:** A small proof is done when it turns green. A real project is never done. You edit a function, and some goals change. A new version of a prover arrives. Why3 itself is upgraded, and a transformation behaves a little differently. Months later, on another machine, someone asks: does all of this still hold? Why3's answer is that every proof is kept as a record, and a record can be checked again.

*Animation, slide S0-1 · A record that has to last*
- **The device: a timeline scrubber under a proof tree.** A project tree of about two hundred goal chips (*illustration*), all green, fills the upper board. Under it a thin timeline runs left to right, with a playhead at its left end.
- On "you edit a function" the playhead slides to a first tick, labelled *edit*. One branch of chips fades from green to amber.
- On "a new version of a prover" the playhead reaches a second tick, *prover 2.4 → 2.6*. A scattered handful of chips turns amber.
- On "Why3 itself is upgraded" a third tick, *Why3 upgrade*; a second branch goes amber.
- On "another machine" the timeline's far end shows a laptop outline beside a server outline.
- On "kept as a record" every chip, green or amber, gains a thin underline: each one is written down.

### S0-2 · Title: Proofs on Record
**VO:** This is about that record. First, what a session holds, and what obsolete and detached mean. Then replay, which turns the record into a test you can run every night, with a detector for proofs that hold for the wrong reason. Then the session command, for reading and editing sessions from scripts. And last, strategies: the programs behind the Auto buttons, and how to write your own.

*Animation, slide S0-2 · Title*
- **The device: four tree rings.** The title *Proofs on Record* sets at the top. Below it a trunk cross-section draws from the heart outward, one ring per clause: *the session* (heart), *replay*, *the session command*, *strategies* (bark). Each ring's label writes along its arc as it closes.
- The goal-status key (series element) sits small at the lower left: green ✓ proved, amber ? unknown or obsolete, red ✗ invalid, grey clock timeout.

---

## S1. What a session holds (~6.3 min)

### S1-1 · Opening a session
**VO:** Start with how a session is opened. why3 ide needs at least one argument, and the first is the session directory. If it doesn't exist, it's created; any further arguments are files to add to it. With just one argument you can name a file instead, and the session directory is that name without its extension. Inside it, Why3 keeps the record in a file called why3session dot xml. The graphical tool also takes the same options as why3 prove, plus the options common to every command.

*Animation, slide S1-1 · Opening a session*
- **The device: a filename that sheds its extension and becomes a folder.** The innermost tree ring (*the session*) warms to the series green, then shrinks to a corner.
- A command card types `$ why3 ide max_sum.mlw` (*illustration*). On "that name without its extension" the `.mlw` peels off the filename like a sticker and falls away; the remaining `max_sum` swells into a folder outline labelled `max_sum/`.
- On "why3session dot xml" a file icon slides into the folder: `max_sum/why3session.xml`.
- On "at least one argument" (replayed as a caption) a second card shows the general form: `why3 ide <session directory> [file …]`, with *created if missing* under the first slot.

### S1-2 · What one proof attempt records
**VO:** A session stores every transformation you applied and every prover you ran. One proof attempt records the prover's complete name, that is its name, its version and an optional alternative, then the time limit and memory limit it was given, and its result: the state of the proof and the time it took. The alternative is how two versions of one prover live side by side: why3 config add-prover registers, say, a development build of CVC4 under its own name.

*Animation, slide S1-2 · What one proof attempt records*
- **The device: a pressed-flower sheet for one proof attempt.** A single tree row, *G3 · Alt-Ergo ✓*, is lifted out of a sketched tree and laid flat on a mounting sheet, like a pressed specimen, with a collection label in the corner headed *one proof attempt* (*illustration*). The label's fields fill in turn on their words: *prover: Alt-Ergo · version 2.1.0 · alternative: —*; *time limit 5 s*; *memory limit 1000 MB*; *result: Valid · 0.00 s*.
- On "two versions of one prover" a second sheet slides in beside the first, its label reading *prover: CVC4 · version 1.5 · alternative: cvc4-dev*, and under both an *example* command card types:
  ```
  $ why3 config add-prover CVC4 /usr/local/bin/cvc4-dev cvc4-dev
  ```
  The word `cvc4-dev` at the end of the command and the label's *alternative* field light together.

### S1-3 · The file underneath
**VO:** The record itself is plain X M L, and its structure is simple. A session lists provers, then files. A file holds theories, a theory holds goals, and a goal holds proof attempts and transformations. A transformation holds goals again, so the tree can go as deep as your splitting does. Each result has one of eight statuses, including step limit exceeded. A goal also stores a shape, a fingerprint of its formula. When you edit the source, Why3 uses shapes to work out which new goal is which old one.

*Animation, slide S1-3 · The file underneath*
- **The device: XML elements punched out as die-cut shapes that slot into a tree.** Left half: an XML card (*illustration, following the session file's published structure*) scrolls through a session for the three-goal file `hello_proof.why`:
  ```xml
  <why3session shape_version="6">
  <prover id="0" name="Alt-Ergo" version="2.1.0"/>
  <file format="why">
   <theory name="HelloProof">
    <goal name="G1" proved="true">
     <proof prover="0"><result status="valid" time="0.00"/></proof>
    </goal>
    <goal name="G2" proved="false">
     <transf name="split_goal_right"> … </transf>
    </goal> …
  ```
- Right half: as each element scrolls past, its outline punches out of the card as a die-cut shape (leaving a matching hole behind) and drops into place as a node of a tree: *session → prover, file → theory → goal → proof / transf → goal*. On "the tree can go as deep" the *transf → goal* edge loops back toward *goal*, drawn as a dotted return.
- On "eight statuses" a column of eight small labels rises beside the tree: *valid, invalid, unknown, timeout, outofmemory, steplimitexceeded, failure, highfailure*. *steplimitexceeded* outlines briefly.
- On "a shape, a fingerprint" a goal node shows a small silhouette glyph; on "which new goal is which" a second silhouette (the edited file's goal) slides over it and they lock together.

### S1-4 · Obsolete and detached
**VO:** Two attributes matter most. Obsolete means the prover ran on an earlier version of this task: change the source, or upgrade Why3 so a transformation changes, and the attempt is kept but must be replayed before you trust it. That's why attempts are often marked obsolete right after the tool starts: it rebuilds every goal from the session and compares. Detached is stronger: the attempt isn't attached to any task at all. The goal disappeared, or a syntax or typing error stopped the file from loading, which detaches everything until it's fixed. Detached attempts stay until you remove or clean them, and you can copy and paste them back onto a goal.

*Animation, slide S1-4 · Obsolete and detached*
- **The device: a goal keyed out of the picture, its attempt left in a lost-and-found tray. `colorKey`, the video's only one.** Two rows sit side by side (*illustration*): *lemma L · Alt-Ergo ✓* and *goal G · Z3 ✓*.
- On "Obsolete means" goal G's source line changes one token; its chip turns amber and the word *obsolete* sets beside it. The row stays in place.
- On "Detached is stronger" lemma L's row has a solid green backdrop. `colorKey` removes that backdrop colour, and the goal row dissolves out of the frame; the attempt *Alt-Ergo ✓* is left hanging in space, its chip now hollow grey, labelled *detached*.
- On "until you remove or clean them" the floating attempt drifts down into a small tray labelled *detached: kept until removed*. On "copy and paste" a copy of it lifts from the tray and settles under a new goal row, *L'*.

### S1-5 · Pause: obsolete or detached?
**VO:** Three things happen to a project, one after another. You make a typo that breaks parsing, then fix it. You delete a lemma. You change the formula of a goal. For each, what happens to its proof attempts: obsolete, or detached? Your turn. <gap 4>

*Animation, slide S1-5 · Pause*
- **The device: three event cards with blank chips.** Three cards stand in a row (*illustration*): *1 · a typo breaks parsing, then is fixed*, *2 · lemma L is deleted*, *3 · goal G's formula is edited*. Under each sits an empty chip outline.
- At "Your turn" the countdown ring starts at the right. Nothing moves.

### S1-6 · Answer, and the tools on the tree
**VO:** While the typo is there, every attempt is detached, and they reattach when it's fixed. The deleted lemma's attempts stay detached until you remove them. The edited goal's attempts become obsolete. To redo them, the tree's right-click menu has two replays: replay valid obsolete proofs, which only reruns attempts that used to succeed, and replay all obsolete proofs. Mark obsolete, the O key, forces everything to be replayed. And bisect takes a valid proof and shrinks its context, to find the hypotheses the prover really used.

*Animation, slide S1-6 · Answer, and the tools on the tree*
- **The device: the chips fill, then a right-click menu fans out like a hand of tools.** The three cards from S1-5 return. On their words the chips fill: card 1, hollow grey with *detached* and then, on "reattach", flipping back to the original colours (*illustration*); card 2, hollow grey, *detached*; card 3, amber, *obsolete*.
- The cards slide up. A right-click menu (*schematic*) opens beside a tree row and its items fan out one per line, each lighting on its word: *Replay valid obsolete proofs* (with a caption *only those that were Valid*), *Replay all obsolete proofs*, *Mark obsolete · O*, *Bisect* (caption: *valid proofs only · shrinks the context*).
- On "the hypotheses the prover really used" a small context list of eight hypotheses (*illustration*) halves twice, leaving two lit.

### S1-7 · Menus, the command field and the keys
**VO:** The rest of the menus are worth one tour. Right-click a row for the provers, the strategies, edit, clean, remove and interrupt. Edit on an automatic prover shows you the exact file sent to it; on an interactive one, it opens the proof script. Focus narrows the tree to one node, and select next unproven goal, Control down, jumps you to work. Between the source and the messages there's a text field: type help for its commands. Everything in the menus works there, plus transformations with arguments, and a prover name followed by a time limit. And the keys you'll use most: E to edit, R to replay, C to clean, Delete to remove, O to mark obsolete, and Return to jump to the command field.

*Animation, slide S1-7 · Menus, the command field and the keys*
- **The device: a keyboard seen by heat. `thermalVision`, the video's only one.** On "one tour" a full menu sheet (*schematic of the graphical tool's menus*) unrolls on the left, every item in small type, grouped as the tool groups them: *File* (Add File to session, Preferences, Save session, Save files, Save session and files, Save all and Refresh session, Quit), *Tools* (Strategies, Provers, Transformations, Edit, Replay valid obsolete proofs, Replay all obsolete proofs, Clean node, Remove node, Mark obsolete, Interrupt, Bisect, Focus, Unfocus, Copy, Paste), *View* (Enlarge font, Reduce font, Collapse proved goals, Expand all, Collapse under node, Expand below node, Expand all below node, Go to parent node, Go to first child, Select next unproven goal), *Help* (Legend, About). Items light on their words.
- On "a text field" a single-line input box draws between a source pane and a message pane; `help` types into it, then `alt-ergo 20` (*illustration*: a prover name and a time limit).
- On "the keys you'll use most" a keyboard outline fills the right half and `thermalVision` turns it into a heat image: `E`, `R`, `C`, `Delete`, `O` and `Return` glow hot, `Ctrl`+`↓` and `!` warm, the rest stay cool. Beside it a small legend lists the full set from the tool: *Ctrl-s save session and files · Ctrl-r save all and refresh · Ctrl-q quit · Ctrl-plus / Ctrl-minus font · ! collapse proved · − / + collapse / expand node · Ctrl-c / Ctrl-v copy / paste · Ctrl-up parent · Ctrl-down next unproven · Return command field · e edit · r replay · c clean · Delete remove · o mark obsolete*.

### S1-8 · Preferences that stick, and choices remembered
**VO:** Preferences have two close buttons. Close applies your changes for this run only; Save and Close writes them to Why3's configuration file. The General tab holds the time limit, the memory limit, how many provers may run at once, whether you may edit source in the tool, and when to save the session: on exit, which is the default, never, or ask. Appearance controls how much of a task you see, for instance the full context rather than just the current module. Editors picks the editor for each interactive prover, say Emacs with Proof General instead of CoqIDE for Coq, now called Rocq. Provers hides provers from the menus. And when you upgrade a prover, the choice you make, keep, remove, upgrade or copy, is remembered per prover, and replay follows it too. That last tab lists those decisions; click one to forget it.

*Animation, slide S1-8 · Preferences that stick, and choices remembered*
- **The device: settings written in the fog on a window, or fired into a ceramic tile.** A tabbed dialog (*schematic*) shows five tabs: *General · Appearance · Editors · Provers · Uninstalled provers policies*. On "General" its values are written with a fingertip in the fog on a window pane: *time limit 5 s · memory 1000 MB · parallel provers 4 · allow source editing · save on exit: always (default) / never / ask* (*illustration values*).
- On "Close" the fog clears at a *quit* icon and the writing goes with it. On "Save and Close" the same values are fired into a glazed ceramic tile labelled *why3.conf*, which stays.
- On "Appearance" the tab switches and five toggles list: *full task context · attributes · coercions · source locations · time and memory limits per proof*; the first switches on and a task pane behind it grows from a few lines to many. A small line adds *alternative icon set (if installed)*.
- On "Editors" a row reads *Coq (now Rocq): CoqIDE → Emacs + Proof General*.
- On "remembered per prover" the last tab opens: two rows fired on the tile, *Alt-Ergo 2.1.0 → upgrade*, *CVC4 1.5 → keep* (*illustration*). On "click one to forget it" the second row chips off the tile.

---

## S2. Replay, every night (~3.9 min)

### S2-1 · A regression test
**VO:** Replay is how the record becomes a test. why3 replay, given a session directory, loads why3session dot xml and reruns every proof in it. Then it shows only the differences. If nothing changed, proved or not, it prints nothing about that goal, and the summary at the end hides every file, theory and goal that's fully proved. The exit code is zero if there was no difference and one if there was; anything else means replay itself failed. That's exactly what a nightly script needs.

*Animation, slide S2-1 · A regression test*
- **The device: a seismograph that only moves for a difference.** The second tree ring (*replay*) warms, then shrinks to the corner.
- A command card: `$ why3 replay [options] <project directory>`. Beside it a seismograph drum turns slowly, its pen drawing a flat line across a strip labelled *night 1, night 2, night 3* (*illustration*).
- On "only the differences" the pen jumps once on night 3, a single spike labelled *G7: valid → timeout*. Everything before and after it stays flat.
- On "exit code" a two-position dial under the drum reads *0 · no difference* through the flat nights and snaps to *1 · difference* at the spike. A small third label, *other · replay failed*, sits greyed at the dial's edge.
- On "a nightly script" the drum shrinks into a calendar cell labelled *02:00*.

### S2-2 · When the session is saved
**VO:** Obsolete attempts are replayed anyway, just as in the graphical tool. But replay only writes the session back if two things are true: every attempt gave the same result as before, and every goal is proved. Force saves it when everything matched, even if some goals are still unproved. Don't save never saves. Obsolete only skips the run if nothing is obsolete. Merging only just merges the old session with the new file, and exits with one if anything is obsolete or detached. Ignore shapes stops shape matching when very similar goals get mixed up, or when an old session loads badly. And prover limits the replay to one prover.

*Animation, slide S2-2 · When the session is saved*
- **The device: a two-key console.** A *write why3session.xml* button sits under a cover that opens only when two keys are turned: *key 1: every result unchanged*, *key 2: every goal proved*.
- On "two things are true" both keys turn, the cover lifts and the button presses; a disk icon fills. Reset.
- On "Force" a *--force* tag turns key 2 by itself, and the button presses once key 1 turns too; caption: *needs: same results*.
- On "Don't save never saves" a padlock clamps the cover: *--dont-save*.
- The remaining options type down a side card as they are named: `--obsolete-only` (*run only if something is obsolete*), `--merging-only` (*merge only · exit 1 if obsolete or detached*), `--ignore-shapes` (*for near-identical goals, or old sessions*), `--prover=<prover>`, `-q` (*quiet*).

### S2-3 · Pause: exit code, and saved?
**VO:** Ten goals. The session holds nine valid results and one unknown. Tonight's replay gives exactly the same ten answers. What's the exit code, and is the session saved? Try it. <gap 4>

*Animation, slide S2-3 · Pause*
- **The device: two ruled columns, last night and tonight.** Two columns of ten rows (*illustration*): *recorded* and *tonight*, each nine green ✓ and one amber ? in the same row. Under them two blanks: *exit code: __*, *saved: __*.
- At "Try it" the countdown ring starts. Nothing moves.

### S2-4 · Answer, and limits for slower machines
**VO:** Exit code zero: nothing differs. And the session is not saved, because one goal still isn't proved; with force it would be. Replay doesn't use the old limits unchanged. Time factor gives each attempt a limit of that many times the time it took before, ten by default, so raise it on a slower machine. Use steps passes the old step limits instead, which helps reproduce a proof exactly, if the prover is deterministic for a given step count. That isn't guaranteed.

*Animation, slide S2-4 · Answer, and limits for slower machines*
- **The device: ghost extensions growing behind each time bar.** The blanks fill: *exit code: 0*, *saved: no (G10 unproved) · with --force: yes*.
- The columns clear. Three horizontal bars (*illustration*) show former proof times: *0.4 s*, *1.1 s*, *0.2 s*. On "ten by default" a translucent extension grows behind each bar to ten times its length, labelled *4 s*, *11 s*, *2 s*; the option `--time-factor=f` (*default 10*) sets above them.
- On "slower machine" the extensions stretch further, to ×30, and a small *slower machine* glyph appears.
- On "step limits" the bars change units: a step count appears on each (*1 step*, *212 steps*, *37 steps*, *illustration*) and `--use-steps` sets above. On "isn't guaranteed" a small amber caution glyph pins to it: *deterministic per step count? not guaranteed*.

### S2-5 · Smoke: proving the opposite
**VO:** A proof can hold for the wrong reason. If the hypotheses around a goal contradict each other, any goal follows from them, and every prover will happily say valid. The smoke detector looks for that. With the top setting, which is the default, it takes each proved goal, negates it, and sends the negation to the same prover with the same time limit. If the opposite of a proved goal is also proved, the context is contradictory, and replay prints smoke detected, and exits with one.

*Animation, slide S2-5 · Smoke: proving the opposite*
- **The device: a negation cap, and the scene's tones crushing dark. `curves`, the video's only one.** A goal card holds the source's example: `Goal G : forall x:int. q x -> (p1 x \/ p2 x)`, with a green ✓ chip *Alt-Ergo*.
- On "negates it" a `~ (` cap slides onto the front of the formula and a `)` onto its end, giving `Goal G : ~ (forall x:int. q x -> (p1 x \/ p2 x))`. The prover chip and *same time limit* carry across on a short track.
- On "also proved" the negated card's chip turns green too, and `curves` drags the whole frame's tone curve down: the board, the cards and the context column behind them darken together, as if the room had filled with smoke. An *example output* line types across the dark:
  ```
  goal 'G', prover 'Alt-Ergo 0.93.1': Smoke detected!!!
  ```
  followed by `Smoke detected (exit code 1)`. A small caption: *otherwise: No smoke detected (exit code 0)*.

### S2-6 · Smoke, deep
**VO:** The deep setting pushes the negation inside. It keeps the quantifier and keeps the premise q x as an assumption, and negates only the conclusion. If that's proved, the context together with the goal's own premises is contradictory. That isn't always a mistake: a program's verification conditions can include a path that can never run, and its premises are rightly impossible. The smoke detector can't run on an out-of-date session, and it never changes the session. Turn it off with none.

*Animation, slide S2-6 · Smoke, deep*
- **The device: a lens that bulges inward. `barrelDistortion`, the video's only one.** The goal card from S2-5 returns in its clear tones. A round lens moves over it and `barrelDistortion` bulges the formula's centre: the `forall x:int.` and `q x ->` at the edges stay put, while the `~` travels inward and lands on the conclusion alone, giving (*illustration: the deep form, premises kept as assumptions*):
  ```
  Goal G : forall x:int. q x -> ~ (p1 x \/ p2 x)
  ```
- On "a path that can never run" a tiny program fork (*illustration*) shows two branches; the right one is dashed and labelled *infeasible path*. Its premise chip reads *false*, and a small amber chip *deep smoke: not necessarily a bug* attaches.
- On "can't run on an out-of-date session" an amber chip *obsolete session → no smoke test* sets at the bottom; on "never changes the session" a lock glyph sets beside *why3session.xml*.
- The option line completes: `--smoke-detector[=none|top|deep]`.

---

## S3. The session command (~2.8 min)

### S3-1 · Five subcommands
**VO:** Everything in the record can also be read, and some of it changed, from the command line, with why3 session and a subcommand. Info, latex and html read sessions and never modify them. Update modifies one. Create makes a new session from source files, named with minus o.

*Animation, slide S3-1 · Five subcommands*
- **The device: a pocket knife with five blades.** The third tree ring (*the session command*) warms, then shrinks to the corner.
- A command card: `$ why3 session <subcommand> [options] <session directories>`. Beside it a pocket knife opens five blades, one per word: *info*, *latex*, *html* (three blades in pale steel, tagged *read only*), *update* (an amber blade, *modifies*), *create* (a green blade, *new session · source files · -o <dir>*).

### S3-2 · Info and statistics
**VO:** Info reports. Provers lists the provers a session uses; edited files lists the proof scripts you edited, and with print zero you can pipe them safely into another command, for instance git add. Session stats counts goals. On the three-goal file, three root goals, two proved; two subgoals from the split, one proved; G2 dot zero not proved by anyone. Provers stats gives each prover's attempts, successes, and minimum, maximum and average time, but times count successful attempts only. And graph draws comparisons between provers: cumulative time, ratio histograms, or a scatter plot.

*Animation, slide S3-2 · Info and statistics*
- **The device: a pill-counting tray.** On "edited files" an *example* card types (session name *illustration*):
  ```
  $ why3 session info --edited-files --print0 my_proofs | xargs -0 git add
  ```
  and its pipe glyph lights green, with a caption *\0 separators: safe for names with spaces*.
- On "Session stats" a counting tray slides in: the five goals of the three-goal file are small tablets (G1, G2, G3, G2.0, G2.1). A spatula sweeps the three root tablets into a channel marked *root goals: 3*, and the green ones fall into *proved: 2*; then the two subgoal tablets into *sub goals: 2 · proved: 1*. G2.0 is left alone in a dish marked *not proved*.
- An *example output* card sets beside the tray (copied from the source):
  ```
  == Number of root goals ==
    total: 3  proved: 2
  == Number of sub goals ==
    total: 2  proved: 1
  ...
    Alt-Ergo 2.1.0   :     5     3   0.00   0.00   0.00
    Coq 8.11.2       :     1     0   0.00   0.00   0.00
  ```
  On "successful attempts only" the three time columns outline with *successful attempts only*.
- On "graph" three thumbnails set in a row, labelled *all: cumulative time per prover*, *hist: time ratio per pair*, *scatter: one dot per goal, the diagonal splits who was faster* (*illustration*).

### S3-3 · LaTeX and HTML
**VO:** Latex writes the session as tables, one per theory by default, or one per element you name with minus e, as file dot theory dot goal. Its macros, for prover names, valid times, timeouts and so on, are yours to define, so the colours are up to you. Html writes why3session dot html, as a table or a simple tree. In the table, a grey cell means the prover wasn't run, green means valid, orange anything else, and a red goal is unproved.

*Animation, slide S3-3 · LaTeX and HTML*
- **The device: the session tree turned over as a printed page. `pageTurn`, the video's only one.** A small session tree for the three-goal file sits on a page. On "as tables" `pageTurn` turns that page over and its back is a typeset table: rows *G1, G2 (split_goal_right: G2.0, G2.1), G3*, columns *Alt-Ergo 2.1.0 · Coq 8.11.2* (*illustration*). Options write in the margin: `--style=1|2`, `--longtable`, `-e file.theory.goal`, `-o <dir>`.
- On "macros" five macro names type in a strip: `\provername{…}`, `\valid{…}`, `\noresult`, `\timeout`, `\explanation{…}`; the `\valid` cells of the table tint green as it is "defined".
- On "Html" the table re-renders as a browser frame titled *why3session.html*, colours following the narration: a `---` cell in grey on "wasn't run", green on "valid", orange on "anything else", and the G2 row's name cell red on "unproved". A small toggle in the frame corner reads *table / simpletree*; side options: `--context`, `--add_pp`, `--coqdoc`.

### S3-4 · Update
**VO:** Update edits a session in bulk. Rename file renames a source file, in the session and on disk. Mark obsolete, remove proofs, and add provers act on every attempt, or only on those that match filters: by prover, obsolete or not, proved or not, leaves only, or by status. So moving a project to a new prover is: add provers for it, replay, then remove the old prover's proofs with a filter.

*Animation, slide S3-4 · Update*
- **The device: a filter bar that dims everything it doesn't match.** A session tree of a dozen attempts (*illustration*) lies flat. Above it a filter bar builds from chips as they are named: `--filter-prover=Alt-Ergo`, `--filter-obsolete=yes`, `--filter-proved=no`, `--filter-is-leaf=yes`, `--filter-status=invalid`. With each chip, attempts that don't match dim to 20 %.
- On "rename file" a small file label `old.mlw → new.mlw` updates both in the tree and on a disk glyph.
- On "moving a project" three steps type down a side card (*illustration*): `--add-provers=CVC5` (new rows appear at every goal), `why3 replay` (the new rows turn green), `--remove-proofs --filter-prover=CVC4` (the old rows vanish).

### S3-5 · Create, then bench
**VO:** Create builds a new session from source files without running any prover. You choose transformations to apply first, the provers, and their time, step and memory limits. Then why3 bench runs every attempt that hasn't been tried yet, saving the session every sixty seconds, so it can be interrupted and resumed. Minus f reruns everything.

*Animation, slide S3-5 · Create, then bench*
- **The device: rows of untried attempts, and a sprinkler that sweeps them.** A command card (*illustration*): `$ why3 session create -a split_vc -P alt-ergo:z3 -t 10 -o my_bench file.mlw`. Rows of hollow chips (untried attempts) lay themselves out in a grid, labelled *no prover started*.
- On "why3 bench" a sprinkler head at the grid's edge starts a slow sweep; each chip its arc crosses fills green, amber or grey. A small clock face ticks *60 s*; at each tick a disk glyph blinks: *session saved (-d <sec>, default 60)*.
- On "interrupted and resumed" the sweep halts mid-grid, then restarts from where it stopped. On "Minus f" every chip empties and the sweep restarts from the first row: `-f`.

---

## S4. Strategies (~3.7 min)

### S4-1 · The buttons
**VO:** Last, what gets tried in the first place. The Tools menu's strategies, and the right-click strategy list, offer Split VC and Auto levels zero to three. Level zero tries a few provers with a short time limit. Level one is the same with longer limits. Level two tries provers, then splits the goal and tries again on each piece. Level three also tries a few useful transformations, more provers, and longer limits. Each button is a small program, and you can read it.

*Animation, slide S4-1 · The buttons*
- **The device: strategy buttons lifted off the toolbar. `bevelAlpha`, the video's only one.** The fourth tree ring (*strategies*) warms, then shrinks to the corner.
- A flat toolbar strip shows five labels: *Split VC · Auto level 0 · 1 · 2 · 3*. On "Each button" `bevelAlpha` raises each label into a bevelled physical button, one by one on its description, each with a one-line caption under it: *few provers · short*, *same · longer*, *provers, split, retry*, *+ transformations · more provers · longer*.
- On "a small program" the Auto level 2 button tilts back to show a slip of code on its underside.

### S4-2 · A language for strategies
**VO:** The language has five instructions. c, a prover, a time in seconds and a memory in megabytes, calls that prover: success ends the strategy, failure goes on to the next line. Several calls joined by bars run in parallel, and the first success stops the rest. t, a transformation and a label applies the transformation; if it works, the strategy carries on at that label, separately on every subgoal it produced; otherwise, the next line. g jumps to a label. A name with a colon declares a label, and exit ends. Strategies like these live in Why3's configuration file. Provers are named as name, version, and an alternative, here empty.

*Animation, slide S4-2 · A language for strategies*
- **The device: a pointing hand that reads the program, and leaps in the margin.** A program card (*illustration*, built from the five forms):
  ```
  start:
  c Z3,4.8.4, 1 1000
  c Alt-Ergo,2.3.0, 5 1000 | CVC4,1.7, 5 1000
  t split_vc start
  g exit
  ```
  A small pointing-hand glyph in the left margin rests on each line as it is explained.
- On "success ends" a green ✓ beside the `c` line sends a short arrow off the right edge: *end*; on "failure" an amber ? sends the hand down one line.
- On "in parallel" the `|` bars light and two small prover chips race; the first to go green greys the other: *interrupted*.
- On "carries on at that label" a dotted leap arcs up the margin from `t split_vc start` to `start:`, then splits into two leaps, labelled *subgoal 1*, *subgoal 2*.
- On "name, version, and an alternative" the token `Z3,4.8.4,` enlarges and three brackets label its parts: *name · version · alternative (empty)*.

### S4-3 · Levels zero to two
**VO:** Here are the defaults, for a configuration that found Z3, Alt-Ergo and CVC4. Level zero calls each in turn for one second and a thousand megabytes. Level one runs all three at once, for five seconds. Level two starts like level zero; if all three fail, it applies split VC and goes back to the start for each subgoal. If the split does nothing, it runs all three in parallel for ten seconds and four thousand megabytes. Split VC alone is one line: apply split VC, then stop.

*Animation, slide S4-3 · Levels zero to two*
- **The device: a pachinko board.** Three *example output* program cards stack at the left (copied from the source): `Auto_level_0`, `Auto_level_1`, `Auto_level_2`, and above them `Split_VC: t split_vc exit`.
- Right: a vertical pachinko board (*illustration*). A ball labelled *goal* drops in at the top. For level zero it passes three pins in a column, *Z3 1 s*, *Alt-Ergo 1 s*, *CVC4 1 s*; at each a small gate either catches it in a green cup (*proved*) or lets it fall on. For level one the three pins sit side by side on one row, *5 s each*, and the ball meets all three at once.
- On "applies split VC" the level two board shows a splitter pin under the third pin: the ball cracks into two smaller balls, and each is carried by a side rail back to the top (*start:*). On "If the split does nothing" a ball that can't split rolls past the splitter to a wide bottom row of three pins, *10 s · 4000 MB · parallel*.

### S4-4 · Pause: count the prover runs
**VO:** Level two, on a goal G. None of the three provers proves G in one second. Split VC splits it into A and B. Alt-Ergo proves A in one second. Nothing proves B in one second, B won't split further, and Z3 needs eight seconds for it. How many times is a prover started, in total? Your turn. <gap 4>

*Animation, slide S4-4 · Pause*
- **The device: the scenario written on a single card.** The level two program card stays on the left. On the right, three goal balls in a row (*illustration*) with their notes: *G: no prover at 1 s · splits into A, B*; *A: Alt-Ergo at 1 s*; *B: no split · Z3 needs 8 s*. A blank: *prover starts: __*.
- At "Your turn" the countdown ring starts. Nothing moves.

### S4-5 · Answer, and level three
**VO:** Eleven. Three for G. Two for A: Z3 fails, Alt-Ergo succeeds. Six for B: three in turn, then three in parallel, where Z3 wins. Level three adds two more provers, Eprover and Spass, so five. One second each, then split VC and restart; then all five at five seconds; then introduce premises, and inline the goal. If inlining works, it splits with split all full, not split VC, and restarts. Otherwise, all five run in parallel for thirty seconds. One quirk: introduce premises jumps to the very next line on success, so success and failure end up in the same place.

*Animation, slide S4-5 · Answer, and level three*
- **The device: a route traced in green through the printed program.** The blank fills: *prover starts: 11*, with a breakdown under it: *G 3 · A 2 · B 3 + 3*. The scenario card clears.
- The source's `Auto_level_3` program (*example output*) fills the right side. A green route traces down it as the narration names each step: the five `c … 1 1000` lines, `t split_vc start` with a short return arrow to `start:`, the five-prover `… 5 2000` line, `t introduce_premises afterintro`, `afterintro:`, `t inline_goal afterinline`, `afterinline:`, `t split_all_full start`, `trylongertime:`, and the final `… 30 4000` line.
- On "not split VC" the token `split_all_full` outlines amber.
- On "the very next line" the success arc from `t introduce_premises afterintro` and the fall-through arrow from the same line both land on `afterintro:`, drawn as two lines merging into one: caption *same place either way*.

### S4-6 · Your own strategies
**VO:** The defaults are built from whichever provers your why3 config detected, so your levels will name your provers and versions. You can write your own program in the same language and add it to the configuration file, and it joins the strategy list. Beyond this language, strategies can be written in OCaml, on top of Why3's library. Those can inspect the goal's formulas and choose transformations by their shape.

*Animation, slide S4-6 · Your own strategies*
- **The device: a new entry joining the strategy list.** The right-click strategy list (*schematic*) shows *Split VC · Auto level 0 · 1 · 2 · 3*. On "your provers and versions" the version strings inside a small program card re-type themselves: `Z3,4.8.4,` becomes `Z3,<your version>,` (*illustration*).
- On "write your own" a four-line program (*illustration*) writes on a card labelled *goes in your Why3 configuration file*:
  ```
  start:
  c Alt-Ergo,2.6.0, 2 2000
  t split_vc start
  c Z3,4.13.0, 20 4000
  ```
  and a new entry, *my quick split*, slides into the strategy list under level 3.
- On "in OCaml" a second, darker list entry appears beside it, tagged *goal-oriented · OCaml*, with a small glyph of a formula tree under a magnifier.

### S4-7 · A strategy that writes proofs
**VO:** One such strategy is forward propagation, for rounding errors with unbounded floats. Given a goal that bounds the error of a float expression, it works up the expression, and for each operation applies a lemma that bounds that step's error from its arguments' errors. It only uses assert and apply, and it builds a proof tree whose nodes the Auto strategies then prove. Split VC first, pick the postcondition, run it from the command field or the right-click menu. It even works without a bound in mind: it asserts one it can prove, which you can then use. Lemmas exist for addition, subtraction, multiplication, negation, log, exp, and iterated sums.

*Animation, slide S4-7 · A strategy that writes proofs*
- **The device: error bands climbing an expression tree.** An *example* code card (copied from the source):
  ```
  use real.RealInfix
  use real.Abs
  use ufloat.USingle
  let ghost addition_errors_basic (a b c : usingle)
    ensures {
      let exact = to_real a +. to_real b +. to_real c in
      let exact_abs = abs (to_real a) +. abs (to_real b) +. abs (to_real c) in
      abs (to_real result -. exact) <=. 2. *. eps *. exact_abs
    }
  = a ++. b ++. c
  ```
- Right: the expression `a ++. b ++. c` as a tree, leaves `a`, `b`, `c`, two `++.` nodes above. On "works up the expression" a thin translucent band, the error bound, appears on the lower `++.` node, then a wider band on the top node, each node tagged *assert · apply lemma*.
- On "builds a proof tree" the bands become a small proof tree of nodes with amber chips; on "Auto strategies then prove" they turn green one by one.
- On "Split VC first" three step chips set along the bottom: *1 split_vc · 2 select the postcondition · 3 forward_propagation*. On "Lemmas exist for" a strip lists: *+ − × negation · log · exp · iterated sum*.

---

## S5. Close (~0.5 min)

### S5-1 · The record, kept
**VO:** So a Why3 proof is a record: which prover, which version, which limits, which result, in a session file you can read. Replay checks the record every night, the smoke detector checks it isn't proving things for a bad reason, the session command reads and edits it from scripts, and strategies decide what's tried in the first place. Keep the record, replay it, and let a strategy do the clicking.

*Animation, slide S5-1 · The record, kept*
- **The device: the four tree rings, called back.** The trunk cross-section from S0-2 returns to the centre. Each ring lights in turn on its clause: *the session* (a pressed sheet and a die-cut node), *replay* (a seismograph line with one spike), *the session command* (a knife blade), *strategies* (a pachinko pin). The bark ring closes last, and the line *Keep the record. Replay it. Let a strategy click.* sets beneath.

---

**Storyboard notes (2026-12-16).**

- **Files.** In `part11/video/src`: `script.mjs` (TITLE, SLUG `why3-guide-part11`, 6 chapters) with the narration in `script/p1.mjs` (chapters 0–2) and `script/p2.mjs` (chapters 3–5); `model.ts` (a small strategy interpreter, the replay saving rule, the time-factor arithmetic, the session statistics and the three smoke formulas, all asserted at load and in agreement with `check/part11-*.py`); `scenes/_shared.tsx` (tree rings, the hollow *detached* chip, the XML and strategy cards), `a.tsx` (S0001–S0104), `b.tsx` (S0105–S0108), `c.tsx` (S0201–S0206), `d.tsx` (S0301–S0305), `e.tsx` (S0401–S0404), `f.tsx` (S0405–S0501), `index.ts`, `thumb.tsx`. Spoken-to-written caption forms are in `tools/meta.mjs` `WRITTEN`. The page is `part11/storyboard/index.html`; the thumbnail is `part11/storyboard/thumb.jpg`.
- **Size.** 29 scenes, 249 stills (one per cue plus each scene's end). Estimated runtime 17:59 (narration 17:31 at 13.5 characters a second, including the three 4 s pauses, plus gaps and bumpers).
- **Narration changes.** The outline's VO was tightened by about a minute to bring the estimate under 18 minutes: shorter phrasing in most scenes, with no Appendix A row lost. Details now only on screen: the end summary hides files, theories and goals (S2-1); Auto levels and Split VC also sit in the right-click list (S4-6's list). Details dropped altogether: an upgraded Why3's transformations "behave a little differently" (S0-1; S1-4 still says it), and that a proposed error bound can then be used (S4-7). S1-3 adds a line introducing the three-goal file. S1-8 takes the General tab before the two close buttons, so there is writing in the fog for *Close* to clear. Spoken forms are used for XML, HTML, ide, CoqIDE, Z3, CVC4, Split VC, OCaml, Eprover, G2.0 and the short options. S1-8 says "its full context" and shows, rather than says, that the default is a shorter view.
- **Deviations from the outline.** S0-1 has 200 chips in eight branches. S1-1 shows the general form first, following the narration. S1-7 gives the menu sheet the full width, then replaces it with the keyboard and the key list. S3-4: after the replay, CVC5 leaves G2 and G2.0 amber, because G2.0 is the invalid goal of the example. S4-3 and S4-5 wrap the long parallel lines after a bar, as the source does; S4-5 shows Auto level 3 as two cards of ten lines, to keep within 12 lines a card. S5-1 puts the four callbacks around the rings.
- **Effects.** All six are used once, as listed, with no substitutions: `colorKey` (S1-4), `thermalVision` (S1-7, over a grey-scale keyboard whose brightness is the heat), `curves` (S2-5), `barrelDistortion` (S2-6), `pageTurn` (S3-3, turning the tree page off the table beneath), `bevelAlpha` (S4-1, one button at a time).
- **`series.tsx`.** No bug hit. It has no colouring for XML or for the strategy language, so `Card2` in `_shared.tsx` draws both in the same card style.
- **Stills.** One full run of all 29 scenes, then S0104, S0201 and S0205 again after small layout fixes found in review.

---

**Video (2026-12-17).** `out/why3-guide-part11.mp4`, 16:01, 1920×1080 at 30 fps, 6 chapters, 29 scenes. It was voiced by Clyde on eleven_v4 (about 13,026 characters). The storyboard was rebuilt at the voiced timing (249 stills). The three countdowns are silent, and only the ring moves during them. Fixed before the render: the green-screen row on S1-4 keeps the series' dark green and flashes the key colour only as the lemma is deleted; it used to sit at full neon for twenty seconds. It plays from `deck/`.

## Appendix A: Coverage

Every point on this part's pages, where it is communicated, and how. V = spoken in the narration; S = on screen. Points shown in full on screen but spoken only in summary are marked S (+V summary).

| # | Point | Page | Slide | How |
|---|---|---|---|---|
| 1 | `why3 ide` takes the common options plus `prove`'s options | 44 | S1-1 | V+S |
| 2 | At least one argument; the first is the session directory, created if missing | 44 | S1-1 | V+S |
| 3 | Other arguments are files added to the session | 44 | S1-1 | V |
| 4 | One argument may be a file; the directory is its name without extension | 44 | S1-1 | V+S |
| 5 | The session stores transformations and prover runs | 44 | S1-2 | V |
| 6 | A proof attempt records the prover's full name (name, version, optional alternative), time limit, memory limit, result (state and time) | 44 | S1-2 | V+S |
| 7 | Result states: Valid, Invalid, Timeout, OutOfMemory, Unknown, Failure, HighFailure (as for `prove`) | 44 | S1-3 | V (eight statuses) + S |
| 8 | Obsolete: the prover ran on an earlier version of the task; replay to clear it | 44 | S1-4 | V+S |
| 9 | Detached: not associated to a task; goal disappeared or a parse/type error detaches all temporarily | 44–45 | S1-4, S1-6 | V+S |
| 10 | Detached nodes are kept until removed (remove or clean) and can be reused by copy/paste | 45 | S1-4 | V+S |
| 11 | Why attempts are marked obsolete at start: goals are rebuilt from the session; source or transformation (new Why3 version) changes are detected | 45 | S1-4 | V |
| 12 | Context menu: prover list (hidable in Preferences), strategy list, edit, replay valid obsolete, replay all obsolete, clean, remove, interrupt | 45 | S1-6, S1-7 | V+S |
| 13 | File menu: add file, preferences, save session / files / both, save all and refresh, quit | 45–46 | S1-7 | S (+V summary) |
| 14 | Session saving policy is configurable | 46 | S1-8 | V+S |
| 15 | Tools ▸ Strategies: Split VC, Auto levels 0–3 and what each does | 46 | S4-1 | V+S |
| 16 | Tools ▸ Provers; a different time limit via Preferences or the command field (prover name + time limit) | 46 | S1-7 | V+S |
| 17 | Tools ▸ Transformations | 46 | S1-7 | S |
| 18 | Edit: for automatic provers shows the file sent; for interactive ones edits the proof script, kept even if the goal changes | 47 | S1-7 | V (+S) |
| 19 | Replay valid obsolete vs replay all obsolete | 47 | S1-6 | V+S |
| 20 | Clean node, Remove node | 47 | S1-7 | V+S |
| 21 | Mark obsolete (replay everything) | 47 | S1-6 | V+S |
| 22 | Interrupt | 47 | S1-7 | V+S |
| 23 | Bisect: shrink the context of a Valid attempt | 47 | S1-6 | V+S |
| 24 | Focus / Unfocus | 47 | S1-7 | V+S |
| 25 | Copy / Paste of proof sub-trees | 47 | S1-4, S1-7 | V+S |
| 26 | View menu: fonts, collapse/expand, navigation, select next unproven goal | 47–48 | S1-7 | S (+V: next unproven) |
| 27 | Help menu: Legend, About | 48 | S1-7 | S |
| 28 | Text command field between source/task and messages; `help`; all menu commands; transformations with arguments | 48 | S1-7 | V+S |
| 29 | Key shortcuts (full list) | 48–49 | S1-7 | S (+V: e, r, c, Delete, o, Return, Ctrl-down) |
| 30 | Preferences: Close (this run) vs SaveClose (saved to the configuration file) | 49 | S1-8 | V+S |
| 31 | General tab: time limit, memory limit, parallel provers, disallow source editing, save policy (always default / never / ask) | 49 | S1-8 | V+S |
| 32 | Appearance: full task context (default: local context only), attributes, coercions, locations, limits; alternative icon set | 49 | S1-8 | V (full context) + S |
| 33 | Editors: default editor, per-prover override (CoqIDE → Emacs + Proof General) | 49 | S1-8 | V+S |
| 34 | Provers tab: which provers show in the menu | 50 | S1-8 | V |
| 35 | Uninstalled provers policies tab: recorded decisions, click to remove | 50 | S1-8 | V+S |
| 36 | `why3 replay` runs a session's proofs; its main purpose is non-regression testing | 52 | S2-1 | V+S |
| 37 | Loads `why3session.xml` from the given directory, reruns all, shows differences only, nothing when unchanged | 52 | S2-1 | V+S |
| 38 | End summary tree hides fully proved files, theories, goals | 52 | S2-1 | V |
| 39 | Obsolete attempts are replayed anyway | 52 | S2-2 | V |
| 40 | Session updated only if all replayed results match and all goals are proved; else IDE or `--force` | 52 | S2-2, S2-4 | V+S |
| 41 | Exit code 0 no difference, 1 difference, other = failure | 53 | S2-1, S2-4 | V+S |
| 42 | `-q` | 53 | S2-2 | S |
| 43 | `--force`, `--dont-save` | 53 | S2-2 | V+S |
| 44 | `--obsolete-only` | 53 | S2-2 | V+S |
| 45 | `--merging-only` (exit 1 if obsolete or detached) | 53 | S2-2 | V+S |
| 46 | `--ignore-shapes` (very similar goals; older sessions) | 53 | S2-2 | V+S |
| 47 | `--use-steps`; reproducibility assumes determinism, not guaranteed | 53 | S2-4 | V+S |
| 48 | `--time-factor=f`, default 10; larger on slower machines | 53 | S2-4 | V+S |
| 49 | `--smoke-detector[=none\|top\|deep]` (default top) | 53–54 | S2-5, S2-6 | V+S |
| 50 | `--prover=<prover>` | 53 | S2-2 | V+S |
| 51 | Smoke detector: detects a self-contradicting context | 54 | S2-5 | V+S |
| 52 | Cannot run on an outdated session; does not modify the session | 54 | S2-6 | V+S |
| 53 | top: negation of each proved goal, same prover, same timeout; example formula | 54 | S2-5 | V+S |
| 54 | deep: negation pushed under quantifiers and implication; premises join the context; not necessarily a mistake (unfeasible WP path) | 54 | S2-6 | V+S (form corrected, App. C) |
| 55 | Output "Smoke detected!!!"; exit codes 1 / 0 with messages | 54 | S2-5 | V+S |
| 56 | `why3 session <subcommand> [options] <session directories>` | 54 | S3-1 | S |
| 57 | Subcommands info, latex, html (read only), update (modifies), create (new, source files, `-o`) | 55 | S3-1 | V+S |
| 58 | `info --provers`, `--edited-files`, `--print0` with `xargs -0` | 55–56 | S3-2 | V+S |
| 59 | `--session-stats`: number of goals (total, proved), goals not proved, goals proved by only one prover | 56 | S3-2 | V+S |
| 60 | `--provers-stats`: attempts, successes, min/max/average time; times over successful attempts only | 56 | S3-2 | V+S |
| 61 | `--graph=all\|hist\|scatter` (gnuplot) and what each shows | 56 | S3-2 | V+S |
| 62 | Example statistics for the three-goal file | 56–57 | S3-2 | V+S |
| 63 | `latex`: tabular per theory, `--style`, `-o`, `--longtable`, `-e file.theory.goal` | 57 | S3-3 | V+S |
| 64 | LaTeX macros defined externally (`\provername`, `\valid`, `\noresult`, `\timeout`, `\explanation`), example definitions | 57–58 | S3-3 | V+S |
| 65 | `html`: `why3session.html`, styles table / simpletree, cell colours | 58–59 | S3-3 | V+S |
| 66 | `html` options `-o`, `--context`, `--add_pp`, `--coqdoc` | 59 | S3-3 | S |
| 67 | `update --rename-file` (renamed on disk too) | 59 | S3-4 | V+S |
| 68 | `--mark-obsolete`, `--remove-proofs`, `--add-provers` | 59 | S3-4 | V+S |
| 69 | Filters: prover, obsolete, proved, is-leaf, status | 59–60 | S3-4 | V+S |
| 70 | `create`: no prover started; `-a` (nestable), `-P`, `-o`, `-t`, `-s`, `-m`; use `bench` next | 60 | S3-5 | V+S |
| 71 | `bench`: runs untried attempts, periodic saves (`-d`, default 60 s), resumable; `-f` reruns all | 66 | S3-5 | V+S |
| 72 | Several versions of one prover; `config add-prover` with a custom name | 33 | S1-2 | V+S |
| 73 | `config list-supported-provers`; provers-detection-data.conf | 33 | — | *dropped*: configuration reference, covered by the prover-setup material of the series' first part |
| 74 | Prover upgrade: keep / remove / upgrade / copy; upgrade marks attempts obsolete | 33 | S1-8 | V (choices named; detail is a re-teach) |
| 75 | Interactive provers: copy duplicates edited scripts, upgrade reuses them | 33 | S1-8 | S (*caption under the plate*: see note) |
| 76 | Choices recorded per prover in the configuration; discard in Preferences | 33 | S1-8 | V+S |
| 77 | Outside the GUI, replay follows the stored upgrade policy | 34 | S1-8 | V |
| 78 | The session command does fine-grained move/copy with filters | 34 | S3-4 | V+S (as add-provers / remove-proofs with filters; App. C) |
| 79 | Strategies automate transformations and provers; mainly for the IDE | 174 | S4-1 | V |
| 80 | Two flavours: basic strategies, and OCaml strategies on the Strategy module (goal-oriented) | 174 | S4-6 | V+S |
| 81 | Basic language: `c p t m`; parallel `|`; `t n lab`; `g lab`; `lab:`; `exit` | 174 | S4-2 | V+S |
| 82 | Strategies go in the Why3 configuration file | 174 | S4-2, S4-6 | V+S |
| 83 | Defaults assume the detected provers | 174 | S4-3, S4-6 | V+S |
| 84 | Split_VC = `t split_vc exit` | 175 | S4-3 | V+S |
| 85 | Auto_level_0, 1, 2 programs and meaning | 175 | S4-3 | V+S |
| 86 | Auto_level_3 program and meaning (five provers, introduce premises, inline, split_all_full, 30 s) | 175–176 | S4-5 | V+S |
| 87 | forward_propagation: purpose (ufloat rounding errors), uses only assert and apply | 176 | S4-7 | V+S |
| 88 | Its process: goal shape `abs (to_real x -. exact_x) <=. C`; recursion over supported operations; proof tree with assert root and apply child | 176 | S4-7 | V (summary) + S |
| 89 | Supported: ufloat +, −, ×, negation; log, exp; iterated sum | 176 | S4-7 | V+S |
| 90 | Example `addition_errors_basic` | 177 | S4-7 | S |
| 91 | Usage: split_vc, select the postcondition, apply by command field or right-click, then Auto | 177 | S4-7 | V+S |
| 92 | Also proposes a provable bound when you have none in mind | 177 | S4-7 | V |
| 93 | Session state in `dir/why3session.xml`, following the session DTD | 180 | S1-3 | V+S |
| 94 | DTD: why3session > prover*, file*; file > path*, theory*; theory > label*, goal*; goal > label*, proof*, transf*; proof > path*, one of result/undone/internalfailure/unedited; transf > goal* | 180–181 | S1-3 | V (shape) + S |
| 95 | Attributes: prover limits, goal `shape` / `sum` / `expl`, proof `edited` / `obsolete`, transf `arg1`–`arg4` | 180–181 | S1-3 | V (shape) + S |
| 96 | Eight result statuses incl. `steplimitexceeded` | 181 | S1-3 | V+S |
| 97 | Graphical counterexample display | 50–52 | — | *dropped*: counterexamples belong to a separate part of the series |
| 98 | Regression script path in the distribution | 52 | — | *dropped*: distribution file path |
| 99 | Strategy example output prover versions (Alt-Ergo 2.3.0, CVC4 1.7, Z3 4.8.4, Eprover 2.0, Spass 3.7) | 174–176 | S4-3, S4-5 | S (*example output*) + V caveat |
| 100 | Pointer to further numeric examples in the examples repository | 177 | — | *dropped*: distribution path |
| 101 | Memory "1 Gb" written as 1000 MB in the programs | 175 | S4-3 | V (a thousand megabytes) |

**Totals:** 101 rows; 97 communicated; 4 dropped (two distribution paths, the counterexample display, which is another part's topic, and a configuration-reference pointer already covered in the series' first part).

*Note on row 75:* S1-8's tile adds, under the *upgrade* row, a one-line caption: *interactive provers: copy duplicates edited scripts · upgrade reuses them*.

---

## Appendix B: Checks

Run with `python3 -I` from `products/why3-guide/`. All pass.

| Script | What it checks | Result |
|---|---|---|
| `check/part11-strategy.py` | An interpreter for the strategy language (`c`, parallel `|`, `t … lab` continuing on each subgoal, `g`, labels, `exit`), running the source's Split_VC and Auto_level_0 to 3 on scripted goals. Level 0 stops at the first success; level 1 starts three at once; Split_VC leaves the subgoals; level 2 restarts each subgoal at `start` and falls to the 10 s line when the split makes no progress; level 3 reaches `inline_goal` whether `introduce_premises` succeeds or not, uses `split_all_full` for its second split, and restarts subgoals at `start`. **Pause S4-4: 11 prover starts (G 3, A 2, B 3 + 3).** | 19 checks pass |
| `check/part11-replay.py` | Replay's exit code and saving rules as stated: silent exit 0 and save when nothing differs and all is proved; a regression or an improvement gives exit 1 and no save; **pause S2-3: exit 0, not saved; saved with `--force`**; `--dont-save`; `--merging-only` exit codes; time-factor arithmetic (0.4 s → 4 s, × 30 → 12 s). | 10 checks pass |
| `check/part11-smoke.py` | Every context (set of possible worlds over a two-element domain) that proves `forall x. q x -> P x`: top fires only on a contradictory context; the deep form **as printed** (`forall x. q x /\ ~ P x`) also fires only on a contradictory context, and implies the top form, so it could never detect more; the form the prose describes (`forall x. q x -> ~ P x`, premises kept as assumptions) fires on 15 consistent contexts, exactly those where the premise is impossible for every x, which is the "unfeasible path" case. | 515 checks pass |
| `check/part11-session.py` | The illustrative `why3session.xml` for the three-goal file matches the DTD's content models and required attributes (88 element checks), and the statistics recomputed from it equal the source's printed example: root goals 3 / proved 2, sub goals 2 / proved 1, not proved G2.0, proved by only one prover G1, G3, G2.1, Alt-Ergo 5 attempts / 3 successes, Coq 1 / 0. | 88 checks pass |

Not checkable without Why3: the exact output formats, the menu contents and the option behaviours beyond what is stated. These are copied from the source and labelled *example output* or *schematic*.

---

## Appendix C: Source notes and corrections

- **Deep smoke detection, printed form (p. 54).** The example writes the deep negation as `forall x:int. q x /\ ~ (p1 x \/ p2 x)`, but the prose says the premises are "pushed in the context" and that deep smoke may come from an unfeasible path. With `/\`, the deep goal implies the top goal, so it can only fire when top would, and an unfeasible path could never trigger it (`check/part11-smoke.py`). The prose's meaning matches `forall x:int. q x -> ~ (p1 x \/ p2 x)`. The video shows that form, tagged *illustration: the deep form, premises kept as assumptions*, and explains it in the prose's terms.
- **Default of `--smoke-detector` (p. 53).** "(default: top)" is read as the value used when the option is given without one; the narration says "the top setting, which is the default" and does not claim replay runs the detector when the option is absent.
- **Session statuses (p. 44).** The session's list of prover results omits StepLimitExceeded, which `prove` and the session file format (p. 181) both include; the video says eight statuses and lists it. "OufOfMemory" is a typo for OutOfMemory.
- **Upgrade choices (p. 33).** The popup is said to offer "three options" but four are listed (keep, remove, upgrade, copy); the video names four. "cvc4 for CVC3" is a typo for CVC4.
- **Move or copy with the session command (p. 34).** The session command has no move or copy option (p. 59). The video shows the nearest real route: `--add-provers`, replay, then `--remove-proofs` with `--filter-prover`.
- **`-use-steps` (p. 53)** is written with one dash once; the option is `--use-steps`.
- **Auto level 3's prose (p. 176)** says "we then attempt a split again"; the program uses `split_all_full`, not `split_vc`. The `t introduce_premises afterintro` line's success label is the next line, so success and failure continue at the same place (said in S4-5; checked).
- **Strategy memory units.** The prose says "1 Gb" where the programs say `1000` (MB); the video says "a thousand megabytes".
- **LaTeX macros (pp. 57–58).** The list says `\timeout` takes no parameter, but the example defines it with one; the example also defines macros the list doesn't mention (`\unknown`, `\invalid`, `\failure`, `\transformation`, `\subgoal`, `\outofmemory`, `\highfailure`). The video names only the five listed macros, without arities.
- **`--edited-files` examples (pp. 55–56)** pass the session as `vstte12_bfs` once and `vstte12_bfs.mlw` once; the video uses an illustrative session name.
- **Statistics prose vs output (p. 56).** The prose describes "Number of goals"; the output splits root goals and sub goals. The video follows the output.
- **Dated versions.** Alt-Ergo 0.93.1 in the smoke output, Alt-Ergo 2.1.0 / Coq 8.11.2 in the statistics, and the strategy listings' provers are shown only as *example output*.
- **Added from standard Why3 behaviour, not stated on these pages.** A transformation that changes nothing counts as failing (the strategy language's "otherwise next line"), which is how S4-3 and S4-4 treat a goal that won't split. "Bisect" is explained as finding which hypotheses a valid proof needs, which is what shrinking its context does.
- **Typos not shown:** "activited", "there are to different buttons", "comming", "the fourth on modify", "command ine", "on average running time", "can also by called", "copy/past".

---

## Appendix D: Devices rejected because earlier outlines used them

Grepped across the 179 `OUTLINE.md` files under `products/` (including Parts 1–5 of this series):

- **Part 1's session devices**: the office daybook pressed with attempts, two ledgers compared line by line for replay, slats closing over failures for clean, and the four-button upgrade dialog. Here the session is a tagged record and an XML-to-tree transcription, replay a seismograph, and upgrade choices are fired into a ceramic tile.
- **Part 5's keycaps** for shortcuts: replaced by the heat image of the keyboard (S1-7).
- **A smoke detector on the ceiling, and a candle** (*Ten Percent Right*): replaced by a negation cap and the tone curve crushing dark (S2-5).
- **A marble run** (*Pause and Try*): replaced by a pachinko board (S4-3).
- **A canal lock** (*Built for the Unknown*, *Model a Little*, *Every Arrow Crossed*, *Where the Spec Ends*, *Purpose-Built*) for saving rules: replaced by a lever held by two safety pins (S2-2).
- **A tally board and an abacus** (*Draw the Line*, *Pause and Sort*, *Ask the Neighbours*) for statistics: replaced by a pill-counting tray (S3-2).
- **A tool roll** (*Purpose-Built*, *A Number to Guess*, *Model-Checked Rust*) for the right-click menu: replaced by a menu fanning out item by item (S1-6).
- **A program counter** (*Not a Computer*, *A Frame for Every Call*, *Never Twice*) for reading strategies: replaced by a pointing hand in the margin with leaps (S4-2).
- **Bookmarks** (several) for the four parts of the video: replaced by tree rings (S0-2, S5-1).
- **A seed tray** (*Room to Grow*) for created sessions: replaced by a grid swept by a sprinkler (S3-5).
- **Flowcharts** (*Purpose-Built*, *Chip to Grip*) for the strategies: replaced by the pachinko board and a route traced through the printed program.
- **A brass plate** (*Start, Stop, Reset*, *Owned by One*, *No Ranking Yet*, …), **chalk on a slate or blackboard** (*Between S and G*, *A Frame for Every Call*, …) and **a kiln** (*One at a Time*, …) for saved preferences: replaced by fog on a window and a fired ceramic tile (S1-8).
- **Tethers** (*Car, Cdr, Cons*, *Seen from Outside*, *Model a Little*, …) from XML to tree: replaced by die-cut shapes (S1-3).
- **Luggage tags, price tags, hang tags and specimen labels** (*Between S and G*, *Proofs That Last*, *Not a Computer*, *Types from Types*, …) for one proof attempt: replaced by a pressed-flower sheet (S1-2).
- **Card flips** (rejected in Part 5), **stamps** (series rule), **a station line and safe doors** (rejected in Part 1), **scissors** (Part 4), **an odometer** (Part 4) and **a telescope** (Part 3): not used.
