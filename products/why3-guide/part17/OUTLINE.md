# Why3 as a Library *(working title)*
### Driving Why3 from OCaml: formulas and tasks, calling a prover and reading its answer, terms over a theory, quantifiers, building and splitting a theory, writing and registering your own transformation, building WhyML programs three ways, counterexamples through the library, and better syntax-error messages

*An outline for one video of the Why3 guide series, from `material/Why3-docs.pdf` (the Why3 1.9.0 manual): the OCaml library tutorial (PDF pp. 130–151) and the developer recipe for syntax-error messages (p. 194).*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

- **It is standalone.** It never says "the manual", "the documentation", "this chapter", a section, figure or page number, and never refers to another video. It names no people and no publications. It makes no promise of later videos. It assumes the viewer reads OCaml comfortably and has seen Why3 prove a goal; it re-teaches in one line what a goal, a task, a theory, a prover and a transformation are, and the four status chips.
- **Review only.** Why3 is not installed and is not run. Every printed output on screen is copied from the source and labelled *example output*, or written for the video and labelled *illustration*. Every OCaml card is copied from the source; a card changed in any way carries a small tag: *corrected* (a bug fixed, listed in Appendix C), *shortened* (error handling or repeated lines left out) or *regrouped* (record fields set two or three to a line). No distribution paths appear on screen.
- **The OCaml on screen is one program, and it is checked.** All OCaml cards (fenced `ocaml:<group>` below) are type-checked together, in order, against a mock of the library's signatures as the source states them, by `check/part17-api.py` (Appendix B). That is how the cards are kept consistent with each other: every name is defined before it is used, and every type fits.
- **The source's listings have bugs.** Fourteen are listed in Appendix C. Nine code cards carry a *corrected* tag (S1-3, S2-3, S3-2, S4-5, S5-2, S5-7, S5-8, S6-1, S6-2): among them the second prover call printing the first call's result, a goal name used but never defined, a goal built backwards (4 = 2 + 2), and a counterexample printed from the wrong result. The narration never mentions the source; where a viewer copying the pattern would trip, it states the right way (S2-3, S3-2, S5-2) or shows the gap (S4-5).
- **Short gaps between scenes:** about 0.6 s, no end holds. Three pause beats (S2-5, S3-5, S4-3), each with the 4-second countdown ring. During a countdown only the question and its figure show, and nothing moves.
- **One animation per slide, written under its beat (*Animation, slide Sx-y*), and no device twice.** Each animation shows what the narration is on: one moving idea per slide, moving only while the narration is on it. Invented pictures are tagged *illustration*.
- **Recurring elements:**
  - **The goal-status chip** (series-wide): green check = proved (#4fb37a); amber question mark = unknown (#e0a84a); red cross = invalid; grey clock = timeout. Here the chips sit beside prover answers (S2-4) and task results (S3-6).
  - **The six signatures**: a book's six folded sections, one per part of the video (*formulas and tasks*, *calling a prover*, *terms and theories*, *your own transformation*, *programs*, *counterexamples*). Sewn to a spine in S0-2, each one opens as its part begins, and the bound book is called back in S7-2.
  - **The code card**: a dark slate card, JetBrains Mono, at most 12 lines, its tag (*corrected*, *shortened*, *regrouped*) in the top-right corner.
  - The countdown ring.
- **Heavy effects** (`@remotion/effects`), each used once, for one meaning:

| Effect | Slide | Meaning |
|---|---|---|
| `lines` | S1-1 | a term becoming printed text: the formula tree fed through a ticker and ruled into lines of output |
| `pixelDissolve` | S3-4 | one closed theory breaking into its proof tasks: the finished sandcastle crumbles to grains of sand |
| `tile` | S3-6 | one prover call repeated for every task in a list: a wallpaper motif rolled out along the tasks (*reused; its first use in the series meant a proved module laid as many instances; here it means a loop*) |
| `dotGrid` | S5-5 | source positions as a grid of seats, line by column: where a typing error can be pinned (*reused; its first use in the series meant the integers as a row of dots; here the dots are positions in a printed file*) |
| `saturation` | S5-7 | typing: a grey, shape-only program tree filling with colour when its parts carry types |
| `radialProgressiveBlur` | S6-1 | which variables a counterexample can show: the located, tagged ones stay sharp, the rest blur away from the focus |

  All six are this part's allotment in the series brief. `lines`, `pixelDissolve`, `saturation` and `radialProgressiveBlur` are unused by Parts 1–16; `tile` and `dotGrid` carry meanings different from their first uses.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 16.7 min: 8 sections, 35 beats, about 13,060 characters of narration at about 13.5 characters a second (≈ 16.1 min), plus three 4 s pauses and about 0.6 s between scenes. The pages are mostly listings; the video shows each listing once, short, and spends the narration on what each call does and why. Type definitions, the ten spec fields and the counterexample-checking calls are shown in full on screen and spoken only in part (Appendix A says which). Nothing important is dropped. |
| **Assumed audience** | An OCaml programmer who has used Why3 from its command line or graphical tool and now wants to call it from a program: to generate goals from another tool, run provers in a pipeline, add a transformation, or emit WhyML programs. |
| **Thesis** | Everything the Why3 tools do, a program can do: the commands are thin layers over an OCaml library. You build formulas as typed values, put them in tasks, hand tasks to provers through a driver, and get back a structured answer. The same library lets you write transformations and build whole programs, from untyped syntax or straight from typed parts. |
| **One-line answer** | Build the term, wrap it in a task, call the prover, read the answer: then do the same at scale. |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **term** (one OCaml type for both terms and formulas), **logic symbol** (`lsymbol`: a function or predicate symbol), **variable symbol** (`vsymbol`), **proposition symbol** (`prsymbol`: the name of a goal, axiom or lemma);
- **task** (a list of declarations ending in one goal; the empty task is `None`), **theory under construction** (`theory_uc`) and closed **theory**;
- **configuration**, **driver** (the translator from a task to one prover's input), **resource limits**, **prover result**, **prover answer**;
- **transformation** (a function from a task to tasks), **registering** it;
- **parse tree** (`Ptree`, untyped), **typing**, **typed declaration**, **module**;
- **location**, **attribute**, **counterexample model**.

### Notation on screen
- OCaml in JetBrains Mono on slate code cards. Module paths (`Term.`, `Task.`) in the series green; type names in amber in type definitions only.
- Printed output in a lighter card labelled *example output*.
- WhyML in JetBrains Mono, `/\`, `\/`, `->` as written. In prose and captions ¬, ∧, ∨, ⇒, ∀, ∃, ≥.
- ⇒ never ⟹; no ½.

---

## S0. Opening (~0.9 min)

### S0-1 · The tool behind the tools
**VO:** Every Why3 command you've typed, and every button in the graphical tool, ends in calls to one OCaml library. And that library is yours to call. From your own program you can build formulas, put them in proof tasks, run provers on them, write new transformations, and build whole WhyML programs, then type them and generate their verification conditions. All of it without a single line of WhyML text.

*Animation, slide S0-1 · The tool behind the tools*
- **The device: a stage flat seen from backstage.** A flat painted as a simplified Why3 window (*illustration*): a goal tree with green chips, a task pane, a row of prover buttons. A `$ why3 prove` command card hangs beside it.
- On "ends in calls to one OCaml library" the flat swings round on a hinge like a theatre set. Its back is plain timber bracing. Each strut carries a stencilled module name, appearing in turn: `Term`, `Decl`, `Task`, `Theory`, `Whyconf`, `Driver`, `Call_provers`, `Trans`, `Ptree`, `Typing`.
- On "yours to call" a slim OCaml code card slides in from the left and docks against the bracing, its first line `open Why3`.
- On "without a single line of WhyML text" the painted front stays out of sight; only the bracing and the docked card remain.

### S0-2 · Title: Why3 as a Library
**VO:** Six parts. Formulas and tasks. Calling a prover and reading its answer. Terms over a theory, quantifiers, and whole theories. A transformation of your own. Programs, built three ways. And counterexamples, through the library. Every listing you'll see is short, and all of them fit together as one program.

*Animation, slide S0-2 · Title*
- **The device: six folded signatures sewn to a spine.** The title *Why3 as a Library* sets at the top. Below it six folded paper sections drop one by one onto a binding cradle, each labelled on its fold as its words are spoken: *formulas and tasks*, *calling a prover*, *terms and theories*, *your own transformation*, *programs*, *counterexamples*. A needle and thread pass through all six folds and draw tight: one spine.
- On "fit together as one program" a thin green thread line runs along the spine's full length.
- The goal-status key (series element) sits small at the lower left.

---

## S1. Formulas and tasks (~1.7 min)

### S1-1 · One type for terms and formulas
**VO:** Start by opening the Why3 library. The module Term builds formulas: t true, t false, and t or joins them into true or false. Notice the type. Why3 uses one OCaml type, term, for both terms, which have a value, and formulas, which are true or false. To see what you built, the module Pretty prints it. Compile with ocamlfind and the why3 package, run it, and the formula comes back as text.

*Animation, slide S1-1 · One type for terms and formulas*
- **The device: a stock ticker printing the formula.** The first signature opens.
- The code card writes in, line by line:
  ```ocaml:api
  open Why3
  let fmla_true  : Term.term = Term.t_true
  let fmla_false : Term.term = Term.t_false
  let fmla1 : Term.term = Term.t_or fmla_true fmla_false
  open Format
  let () = printf "@[formula 1 is:@ %a@]@." Pretty.print_term fmla1
  ```
- On "one OCaml type" the three `Term.term` annotations light amber together; a caption sets: *term = terms (have a value) and formulas (true or false)*.
- On "prints it" a small tree, `t_or` over `t_true` and `t_false`, slides off the card into a brass ticker machine (*illustration*). Ticker tape feeds out of the far side, and `lines` (its only use) rules the tape into evenly spaced print lines as it runs: the tree goes in as nodes and comes out as text.
- On "Compile" a command card: `$ ocamlfind ocamlc -package why3 -linkpkg f.ml -o f`. On "run it" the tape's printed line reads, in an *example output* frame: `formula 1 is: true \/ false`.

### S1-2 · Symbols before atoms
**VO:** Now a formula with propositional variables, A and B implies A. A variable must be declared before it is used. create psymbol makes a predicate symbol from a fresh identifier and a list of argument types, here empty. Its type is lsymbol, a logic symbol, which covers functions and predicates. ps app applies it to its arguments, again none, and gives an atom. One quirk: in WhyML text these names couldn't start with a capital letter. The library doesn't check that.

*Animation, slide S1-2 · Symbols before atoms*
- **The device: a glassblower's bench making two beads.** The code card:
  ```ocaml:api
  let prop_var_A : Term.lsymbol =
    Term.create_psymbol (Ident.id_fresh "A") []
  let prop_var_B : Term.lsymbol =
    Term.create_psymbol (Ident.id_fresh "B") []
  let atom_A : Term.term = Term.ps_app prop_var_A []
  let atom_B : Term.term = Term.ps_app prop_var_B []
  let fmla2 : Term.term =
    Term.t_implies (Term.t_and atom_A atom_B) atom_A
  ```
- On "a fresh identifier" a glowing gather of glass on a blowpipe (*illustration*) is turned and shaped into a bead; the letter *A* is etched into it, and it cools to clear glass labelled `lsymbol`. A second gather becomes bead *B*.
- On "ps app" each bead is set into a small brass mount, becoming an atom (`term`).
- On "A and B implies A" the mounted beads are joined by two wire links labelled `/\` and `->`; an *example output* line prints under them: `formula 2 is: A /\ B -> A`.
- On "couldn't start with a capital letter" a small amber note: *WhyML text: lower-case symbol names · the library: not checked*.

### S1-3 · A task is a list that ends in a goal
**VO:** A prover is never given a formula alone: it's given a task, the declarations it may use and one goal. The empty task is simply None. A goal needs a name, a proposition symbol made by create prsymbol. add prop decl adds a proposition of one of three kinds: axiom, lemma or goal. Lemmas aren't allowed in a task; they belong in theories. For A and B implies A, the symbols A and B go in first, with add param decl, and the goal comes last.

*Animation, slide S1-3 · A task is a list that ends in a goal*
- **The device: a kebab skewer threaded with declarations.** The code card (*corrected*: the source's message reads `task 2 created:`, while its printed output reads `task 2 is:`; the card prints what the output shows):
  ```ocaml:api
  let task1 : Task.task = None   (* the empty task *)
  let goal_id1 : Decl.prsymbol = Decl.create_prsymbol (Ident.id_fresh "goal1")
  let task1 = Task.add_prop_decl task1 Decl.Pgoal goal_id1 fmla1
  let task2 = None
  let task2 = Task.add_param_decl task2 prop_var_A
  let task2 = Task.add_param_decl task2 prop_var_B
  let goal_id2 = Decl.create_prsymbol (Ident.id_fresh "goal2")
  let task2 = Task.add_prop_decl task2 Decl.Pgoal goal_id2 fmla2
  let () = printf "@[task 2 is:@\n%a@]@." Pretty.print_task task2
  ```
- On "the empty task is simply None" a bare wooden skewer (*illustration*) lies under the card, labelled `None`.
- On "three kinds" three small flags rise beside it: `Paxiom`, `Plemma`, `Pgoal`. On "Lemmas aren't allowed" the `Plemma` flag tips over, with a caption *lemmas: in theories, not tasks*.
- On "go in first" two cubes, *predicate A* and *predicate B*, slide onto the skewer; on "the goal comes last" a pointed cube *goal goal2 : A /\ B -> A* slides on at the tip. Each cube lights the code line that added it.
- At the end an *example output* card prints both tasks, as the source shows them:
  ```text
  task 1 is:
  theory Task
    goal Goal1 : true \/ false
  end
  task 2 is:
  theory Task
    predicate A
    predicate B
    goal Goal2 : A /\ B -> A
  end
  ```

---

## S2. Calling a prover (~3.2 min)

### S2-1 · Find the prover in the configuration
**VO:** To call a prover, read the configuration that why3 config wrote. init config loads it, get main gives its main section, and from that come default limits for time and memory. A prover is a record of name, version and an alternative, which tells apart two setups of one prover. filter provers keeps the provers that match a name, like Alt-Ergo, and max binding takes the last one, the highest version. A filter can also name an exact version, like Alt-Ergo comma two point six point zero, if you'd rather fall back to another than fail.

*Animation, slide S2-1 · Find the prover in the configuration*
- **The device: a crate of vinyl records.** The second signature opens. The code card (*shortened*: the source prints a message and exits where this card calls `failwith`):
  ```ocaml:api
  let config : Whyconf.config = Whyconf.init_config None
  let main : Whyconf.main = Whyconf.get_main config
  let limits =
    Call_provers.{ empty_limits with
                   limit_time = Whyconf.timelimit main;
                   limit_mem  = Whyconf.memlimit main }
  let alt_ergo : Whyconf.config_prover =
    let fp = Whyconf.parse_filter_prover "Alt-Ergo" in
    let provers = Whyconf.filter_provers config fp in
    if Whyconf.Mprover.is_empty provers then failwith "Alt-Ergo not configured"
    else snd (Whyconf.Mprover.max_binding provers)
  ```
- On "the configuration" a wooden crate of vinyl records (*illustration*) fills the right half; each sleeve's label carries a prover record: *name · version · alternative*. Sleeves: *Alt-Ergo 2.5.4*, *Alt-Ergo 2.6.0*, *CVC5 1.2.0*, *Z3 4.13.0* (*illustration*).
- On "filter provers" fingers flick through the crate and every sleeve but Alt-Ergo's dims. On "max binding" the latest pressing, *Alt-Ergo 2.6.0*, is pulled out of the crate and set on the counter.
- On "an exact version" a filter tag reading `"Alt-Ergo,2.6.0"` hangs from that sleeve's corner; a small note under it: *not found? fall back instead of failing*.

### S2-2 · Load a driver, make the call
**VO:** Next comes the driver, the translator from a Why3 task to this prover's input language. Drivers use the standard theories, so first build an environment from the configured load path. Then prove task starts the prover on a task, with the limits, the configuration and the prover's command, and gives back a running call. wait on call waits for it to finish and returns the result.

*Animation, slide S2-2 · Load a driver, make the call*
- **The device: a kitchen order spike.** The code card (*shortened*: the source wraps the driver loading in an error handler):
  ```ocaml:api
  let env : Env.env = Env.create_env (Whyconf.loadpath main)
  let alt_ergo_driver : Driver.driver =
    Driver.load_driver_for_prover main env alt_ergo
  let result1 : Call_provers.prover_result =
    Call_provers.wait_on_call
      (Driver.prove_task ~limits ~config:main
         ~command:alt_ergo.Whyconf.command alt_ergo_driver task1)
  let () = printf "@[On task 1, Alt-Ergo answers %a@]@."
      (Call_provers.print_prover_result ?json:None) result1
  ```
- On "the translator" a small sheet labelled *driver: Why3 task → Alt-Ergo input* slips into the sleeve from S2-1 as its liner notes (*illustration*).
- On "gives back a running call" an order slip, *task1 → Alt-Ergo*, is pushed down onto a steel spike on a kitchen pass (*illustration*): the call is out, the kitchen is working.
- On "wait on call" the slip is lifted off the spike, now carrying a printed result; an *example output* line sets: `On task 1, alt-ergo answers Valid (0.01s)`.

### S2-3 · What comes back
**VO:** The limits are a record: time in seconds, memory in megabytes, and a number of steps. To give one call more time, copy the defaults with a new time limit. The result is a record too: the answer, the process status, the prover's raw output, the time taken, the steps taken, minus one if unknown, and any counterexample models. One trap when you copy this pattern for a second call: print the result you just got, not the first one.

*Animation, slide S2-3 · What comes back*
- **The device: a customs declaration form.** Two type definitions sit on light cards at the left (copied from the source; not part of the checked program):
  ```ocaml-types
  type resource_limits = {
    limit_time  : float;
    limit_mem   : int;
    limit_steps : int;
  }
  ```
  ```ocaml-types
  type prover_result = {
    pr_answer : prover_answer;
    pr_status : Unix.process_status;
    pr_output : string;
    pr_time   : float;
    pr_steps  : int;  (* -1 if unknown *)
    pr_models : (prover_answer * model) list;
  }
  ```
- On "the result is a record" a customs form (*illustration*) slides in at the right, its six boxes headed by the six field names; they fill in turn on their words: *Valid*, *exited 0*, *(raw text)*, *0.01*, *−1*, *[ ]*.
- On "more time" the code card:
  ```ocaml:api
  let result2 : Call_provers.prover_result =
    Call_provers.wait_on_call
      (Driver.prove_task ~config:main ~command:alt_ergo.Whyconf.command
         ~limits:{ limits with Call_provers.limit_time = 10. }
         alt_ergo_driver task2)
  let () = printf "@[On task 2, Alt-Ergo answers %a in %.2f seconds, %d steps@]@."
    Call_provers.print_prover_answer result2.Call_provers.pr_answer
    result2.Call_provers.pr_time result2.Call_provers.pr_steps
  ```
  The `limit_time = 10.` box on a copy of the limits form is amended in pen.
- On "not the first one" the three `result2` names in the printf carry the *corrected* tag; for a beat the struck-through source spelling `result1` shows above each, then fades.

### S2-4 · Eight answers
**VO:** The answer itself is one of eight. Valid: the task holds, according to the prover. Invalid: it doesn't. Timeout and out of memory: a limit was hit. Step limit exceeded: the step limit was hit. Unknown, with a message: the prover couldn't decide. Failure, with a message: the prover reported a failure, it couldn't read its input. And high failure: Why3 couldn't call the prover, or couldn't understand what it said back, because no pattern in the driver matched its output.

*Animation, slide S2-4 · Eight answers*
- **The device: a split-flap departures board.** The type definition sits on a card at the left:
  ```ocaml-types
  type prover_answer =
    | Valid
    | Invalid
    | Timeout
    | OutOfMemory
    | StepLimitExceeded
    | Unknown of string
    | Failure of string
    | HighFailure of string
  ```
- At the right, one row of a split-flap board (*illustration*) clatters to each answer on its word, and a status chip sets beside it where one applies: *VALID* green ✓; *INVALID* red ✗; *TIMEOUT* grey clock; *OUT OF MEMORY*; *STEP LIMIT EXCEEDED*; *UNKNOWN "…"* amber ?; *FAILURE "…"*; *HIGH FAILURE "…"*.
- The three answers that carry a string light their `of string` in the type card as the board shows them.
- On "no pattern in the driver matched" the *HIGH FAILURE* row shows a small driver sheet beside it, with a crossed-out match line.

### S2-5 · Pause: which answer?
**VO:** Three calls. The first: the prover's binary has been deleted, so the command can't start. The second: the prover reads the task, runs for its full ten seconds, and is stopped. The third: you set a step limit, and the prover reaches it. Which answer does each give? Your turn. <gap 4>

*Animation, slide S2-5 · Pause*
- **The device: the split-flap board from S2-4, three rows blank** (callback within the part). Three scenario cards sit to the left of the rows: *1 · the prover's executable is missing*, *2 · runs the full 10 s, then stopped*, *3 · reaches the step limit you set*.
- At "Your turn" the countdown ring starts at the right. Nothing moves.

### S2-6 · Answer, and the naive call
**VO:** High failure, because Why3 couldn't call the prover at all. Timeout. And step limit exceeded. One more thing about calling. Without a time limit, a prover may never return, and your program would wait forever. That's why every call here passes limits: the time limit always applies. Just make sure the limits you pass are the ones you mean.

*Animation, slide S2-6 · Answer, and the naive call*
- **The device: a stopwatch hanging from the order spike.** The three blank rows clatter in turn: *HIGH FAILURE "…"*, *TIMEOUT* (grey clock), *STEP LIMIT EXCEEDED*.
- On "without a time limit" the order spike from S2-2 returns small, a slip on it, and a stopwatch on a chain swings down beside it (*illustration*). On "every call here passes limits" the `~limits` argument in a one-line card, `Driver.prove_task ~limits ~config:main …`, lights, and the stopwatch starts: the call cannot run forever.

---

## S3. Terms, quantifiers, theories (~2.5 min)

### S3-1 · Terms that can't be ill-typed
**VO:** The functions that build terms guarantee one thing: only well-typed terms can be built. Take two plus two equals four. The plus sign isn't built in: read the theory int dot Int from the environment, and look up the symbol infix plus in what it exports. t app infer applies it and works out the result type; a wrong argument type is refused right there. Or give the type yourself with fs app. A task that uses the formula must first use the theory, with use export.

*Animation, slide S3-1 · Terms that can't be ill-typed*
- **The device: jigsaw pieces with shaped tabs.** The third signature opens. The code card:
  ```ocaml:api
  let two  : Term.term = Term.t_nat_const 2
  let four : Term.term = Term.t_nat_const 4
  let int_theory : Theory.theory = Env.read_theory env ["int"] "Int"
  let plus_symbol : Term.lsymbol =
    Theory.ns_find_ls int_theory.Theory.th_export ["infix +"]
  let two_plus_two : Term.term = Term.t_app_infer plus_symbol [two;two]
  let fmla3 : Term.term = Term.t_equ two_plus_two four
  let task3 = None
  let task3 = Task.use_export task3 int_theory
  let goal_id3 = Decl.create_prsymbol (Ident.id_fresh "goal3")
  let task3 = Task.add_prop_decl task3 Decl.Pgoal goal_id3 fmla3
  ```
- On "only well-typed terms" a jigsaw piece *+* (*illustration*) shows two square sockets marked `int` and a square tab marked `int`. Pieces *2* and *2*, square-tabbed, click into its sockets.
- On "a wrong argument type is refused" a round-tabbed piece marked `bool` is pushed toward a socket and stops short with a red ✗; caption *refused when built, not when proved*.
- On "give the type yourself" a one-line card overlays briefly: `Term.fs_app plus_symbol [two;two] Ty.ty_int`, with the result tab already labelled `int`.
- On "use the theory" the assembled *2 + 2 = 4* lifts onto a backing board stencilled *int.Int*.

### S3-2 · Closing over a variable
**VO:** Now a quantifier: for every integer x, x times x is at least zero. Look up times and greater-or-equal in the same way. create vsymbol makes a variable symbol with its type, int, and t var turns it into a term. Build the body as usual, then close it: t forall close binds the listed variables, with an empty list of triggers. And make one more proposition symbol now, goal four: the theory will need it.

*Animation, slide S3-2 · Closing over a variable*
- **The device: a drawstring pouch closing over x.** The code card (*corrected*: the last line is missing from the source):
  ```ocaml:api
  let zero : Term.term = Term.t_nat_const 0
  let mult_symbol : Term.lsymbol =
    Theory.ns_find_ls int_theory.Theory.th_export ["infix *"]
  let ge_symbol : Term.lsymbol =
    Theory.ns_find_ls int_theory.Theory.th_export ["infix >="]
  let var_x : Term.vsymbol =
    Term.create_vsymbol (Ident.id_fresh "x") Ty.ty_int
  let x : Term.term = Term.t_var var_x
  let x_times_x : Term.term = Term.t_app_infer mult_symbol [x;x]
  let fmla4_aux : Term.term = Term.ps_app ge_symbol [x_times_x;zero]
  let fmla4 : Term.term = Term.t_forall_close [var_x] [] fmla4_aux
  let goal_id4 = Decl.create_prsymbol (Ident.id_fresh "goal4")
  ```
- On "a variable symbol" a small token *x : int* sits loose on the board, with `x * x >= 0` drawn above it, both x's tied to the token by thin threads.
- On "close it" a cloth pouch (*illustration*) gathers round the whole formula and its drawstring pulls shut; the pouch's tag reads `forall x:int.`. The token is now inside, its threads still reaching both x's.
- On "triggers" the `[]` in the code lights; caption *no triggers*.
- On "goal four" the last code line carries the *corrected* tag.

### S3-3 · A theory under construction
**VO:** A theory is built in three steps: create one under construction, add declarations one at a time, then close it. Add the goal for true or false, the symbols A and B, then their goal. Using another theory isn't a single call. A small helper opens a scope, exports the theory into it, and closes the scope with import, which is the same as use import in WhyML. Then add goals three and four, and close.

*Animation, slide S3-3 · A theory under construction*
- **The device: a sandcastle built piece by piece.** Two code cards, the second replacing the first on "Using another theory":
  ```ocaml:api
  let my_theory : Theory.theory_uc =
    Theory.create_theory (Ident.id_fresh "My_theory")
  let decl_goal1 : Decl.decl = Decl.create_prop_decl Decl.Pgoal goal_id1 fmla1
  let my_theory = Theory.add_decl my_theory decl_goal1
  let my_theory = Theory.add_param_decl my_theory prop_var_A
  let my_theory = Theory.add_param_decl my_theory prop_var_B
  let decl_goal2 : Decl.decl = Decl.create_prop_decl Decl.Pgoal goal_id2 fmla2
  let my_theory = Theory.add_decl my_theory decl_goal2
  ```
  ```ocaml:api
  let use th1 th2 =   (* the equivalent of "use import th2" inside th1 *)
    let name = th2.Theory.th_name in
    Theory.close_scope
      (Theory.use_export (Theory.open_scope th1 name.Ident.id_string) th2)
      ~import:true
  let my_theory = use my_theory int_theory
  let my_theory = Theory.add_decl my_theory
      (Decl.create_prop_decl Decl.Pgoal goal_id3 fmla3)
  let my_theory = Theory.add_decl my_theory
      (Decl.create_prop_decl Decl.Pgoal goal_id4 fmla4)
  let my_theory : Theory.theory = Theory.close_theory my_theory
  ```
- On "under construction" a patch of smoothed wet sand (*illustration*) carries a stick-in sign, `theory_uc`, and nothing else yet. Each added declaration is a piece patted into place by hand: a tower *goal1*, two walls *A*, *B*, a turret *goal2*.
- On "opens a scope … closes the scope" a courtyard marked *int.Int* is scooped out inside the walls, filled, and walled shut again; the caption reads *open_scope · use_export · close_scope ~import:true = use import*. On "Then add goals three and four" two more towers rise, *goal3* and *goal4*.
- On "close" a moat is drawn round the whole castle and the last gap in its wall fills: the castle is finished, and the sign changes to `theory`.
- An *example output* card prints the closed theory, as the source shows it:
  ```text
  theory My_theory
    (* use BuiltIn *)
    goal goal1 : true \/ false
    predicate A
    predicate B
    goal goal2 : A /\ B -> A
    (* use int.Int *)
    goal goal3 : (2 + 2) = 4
    goal goal4 : forall x:int. (x * x) >= 0
  end
  ```

### S3-4 · One theory, many tasks
**VO:** From a closed theory, split theory computes every proof task at once: one per goal. Each task holds the goal and the declarations above it. Goal three's task holds A, B and the integers. The earlier goals aren't in it: a goal is something to prove, not something to assume.

*Animation, slide S3-4 · One theory, many tasks*
- **The device: the sandcastle crumbling into four sample jars.** The finished castle from S3-3 stands on its patch of sand. On "every proof task at once" `pixelDissolve` (its only use) crumbles the castle to sand, whose grains drift down and settle into four small glass jars on a shelf (*illustration*). Each jar fills with a few labelled grains: one jar *goal1*; one *A, B, goal2*; one *A, B, int.Int, goal3*; one *A, B, int.Int, goal4*. The jars' order on the shelf is not shown yet: they sit under a cloth.
- On "aren't in it" goal1 and goal2's grains in the third jar's place flash and fall away: *goals are not assumptions* (*illustration*, from how a task is defined: declarations plus one goal).

### S3-5 · Pause: in what order?
**VO:** split theory hands back a list of four tasks, one per goal, and the goals were added in the order one, two, three, four. Which task comes first in the list it returns? Your turn. <gap 4>

*Animation, slide S3-5 · Pause*
- **The device: the four jars under the cloth** (callback within the part). Four numbered positions on the shelf, *list position 1 … 4*, each with an empty label. A one-line card: `Task.split_theory my_theory None None`.
- At "Your turn" the countdown ring starts at the right. Nothing moves.

### S3-6 · Answer: reverse it, then call
**VO:** Goal four's task. The tasks come back in reverse order, so reverse the list. Then run the prover on each, exactly as before: one call per task. On a correct setup, all four come back valid.

*Animation, slide S3-6 · Answer: reverse it, then call*
- **The device: a wallpaper roll.** The cloth lifts: the jars read *goal4, goal3, goal2, goal1*. On "reverse the list" they swap end for end into *goal1 … goal4*.
- The code card:
  ```ocaml:api
  let my_tasks : Task.task list =
    List.rev (Task.split_theory my_theory None None)
  let () =
    List.iteri (fun i t ->
        let call =
          Driver.prove_task ~limits ~config:main
            ~command:alt_ergo.Whyconf.command alt_ergo_driver t in
        let r = Call_provers.wait_on_call call in
        printf "@[On task %d, Alt-Ergo answers %a@." (succ i)
          (Call_provers.print_prover_result ?json:None) r)
      my_tasks
  ```
- On "one call per task" the call's four lines lift off the card as a single printed motif on a roll of paper (*illustration*). `tile` (its only use in this part) repeats the motif along the roll as it unrolls behind the jars, one repeat behind each jar.
- On "all four come back valid" a green ✓ chip sets on each jar (*illustration*: the source shows no output for this run).

---

## S4. Your own transformation (~2.2 min)

### S4-1 · Push negations down
**VO:** A transformation turns a task into new tasks. Here's one of your own: push negations down. Not of A and B becomes not A or not B; not of A or B becomes not A and not B. A negated for-all becomes an exists over the negated body, and the other way round. Not true is false, and two negations cancel. Anything else, an atom or an implication, just gets a not in front. negate does this by matching on the term's node, and it opens a quantifier to reach its body and closes it again.

*Animation, slide S4-1 · Push negations down*
- **The device: a mole burrowing down through the formula.** The fourth signature opens. Two code cards, the second replacing the first on "opens a quantifier", copied from the source:
  ```ocaml:api
  open Term
  let rec negate (t:term) : term =
    match t.t_node with
    | Ttrue -> t_false
    | Tfalse -> t_true
    | Tnot t -> t
    | Tbinop(Tand,t1,t2) -> t_or (negate t1) (negate t2)
    | Tbinop(Tor,t1,t2) -> t_and (negate t1) (negate t2)
    | Tquant(Tforall,tq) ->
       let vars,triggers,t' = t_open_quant tq in
       let tq' = t_close_quant vars triggers (negate t') in
       t_exists tq'
  ```
  ```ocaml:api
    | Tquant(Texists,tq) ->
       let vars,triggers,t' = t_open_quant tq in
       let tq' = t_close_quant vars triggers (negate t') in
       t_forall tq'
    | _ -> t_not t
  let rec traverse (t:term) : term =
    match t.t_node with
    | Tnot t -> t_map traverse (negate t)
    | _ -> t_map traverse t
  ```
- At the right, a formula tree drawn as soil layers in cross-section (*illustration*): `¬` at the surface, `∧` below, then `A` and `∀x`, then `P x`. On "becomes" a mole (*illustration*) starts at the `¬` and tunnels down; each connective it passes through flips as it goes, `∧` to `∨`, `∀` to `∃`, and the tunnel splits at each fork.
- On "an atom" the mole surfaces under `A` and leaves a small `¬` mound on it; on "an implication" a `->` node in a second small tree gets a `¬` mound on top and the mole does not enter it.
- On "matching on the term's node" the `match t.t_node with` line lights; on "opens a quantifier" `t_open_quant` and `t_close_quant` light as the mole passes the `∃`.

### S4-2 · Make it a transformation, and register it
**VO:** traverse walks the whole formula and calls negate wherever it meets a not. To make it a transformation, write a function that rebuilds the goal, and wrap it with Trans dot goal. Then register it under a name, with a description. From then on it's a transformation like any other: it appears among the transformations in the graphical tool, by name.

*Animation, slide S4-2 · Make it a transformation, and register it*
- **The device: a fingerpost with a new arm.** The code card:
  ```ocaml:api
  let negate_goal pr t = [Decl.create_prop_decl Decl.Pgoal pr (traverse t)]
  let negate_trans = Trans.goal negate_goal
  let () = Trans.register_transform
             "push_negations_down" negate_trans
             ~desc:"In the current goal,@ push negations down,@ \
                    across logical connectives."
  ```
- On "wrap it with Trans dot goal" a caption traces the types: *prsymbol → term → decl list* ⇒ `Task.task Trans.trans`.
- On "register it" a wooden fingerpost (*illustration*) stands at the right with arms pointing different ways: `split_vc`, `inline_goal`, `compute_in_goal`, `induction`. A new arm, `push_negations_down`, is nailed on, its description hung beneath it on a small board.
- On "appears among the transformations" the fingerpost becomes a short dropdown list with the new name highlighted (*illustration*).

### S4-3 · Pause: what comes out?
**VO:** Apply push negations down to this goal: not of, A and for every x, P of x. What formula comes out? Your turn. <gap 4>

*Animation, slide S4-3 · Pause*
- **The device: a blank output slot under the goal** (no new motion). The goal sets in large type: `not (A /\ forall x. P x)`. Under it an arrow labelled `push_negations_down` points to an empty box.
- At "Your turn" the countdown ring starts at the right. Nothing moves.

### S4-4 · Answer, checked on every valuation
**VO:** Not A, or there exists an x with not P of x. The and became an or, the for-all became an exists, and the negations landed on the atoms. Its truth value never changes. We checked that by brute force, on thousands of random formulas and every way of making their atoms true or false.

*Animation, slide S4-4 · Answer, checked on every valuation*
- **The device: a tray of pinned butterflies.** The empty box fills: `not A \/ (exists x. not P x)`.
- On "Its truth value never changes" a tray of small pinned butterflies appears below (*illustration*): each column one valuation, each butterfly's two wings *before · after*. Their wings are marked in row by row; every butterfly is symmetric, both wings dark or both pale. Caption: *4,000 random formulas · every valuation · 0 mismatches* (from `check/part17-negations.py`).

### S4-5 · One case slips through
**VO:** One case slips through. traverse handles the not at the top, then walks the children of what negate gave back, never that result itself. So three negations over a conjunction leave not of B and C, still unpushed. Cancelling a double negation first, in traverse, fixes it.

*Animation, slide S4-5 · One case slips through*
- **The device: nesting dolls.** Three nested dolls (*illustration*), each painted `¬`, around a two-faced core `B ∧ C`. On "handles the not at the top" the outer doll opens and is set aside with the second (two negations cancelled by `negate`). The third doll stays shut around the core: `¬(B ∧ C)`, with an amber ? beside it.
- On "fixes it" a code card (*corrected*: one line added to the source's `traverse`):
  ```ocaml:api
  let rec traverse (t:term) : term =
    match t.t_node with
    | Tnot { t_node = Tnot t } -> traverse t
    | Tnot t -> t_map traverse (negate t)
    | _ -> t_map traverse t
  ```
  The third doll opens: `¬B ∨ ¬C`. Caption: *found by `check/part17-negations.py`; with the line added, every random formula ends with negations only on atoms, implications and equivalences*.

### S4-6 · Sessions
**VO:** The library also reads and writes proof sessions, the record of every attempt, so a program can keep its proofs the way the graphical tool does. That interface is larger, and a complete example ships with Why3's sources.

*Animation, slide S4-6 · Sessions*
- **The device: a bookmark ribbon.** A closed book (*illustration*) labelled *session API* lies on the board; a green ribbon bookmark hangs from it, its tag reading *example program in the Why3 sources: creating a session*. Nothing else moves.

---

## S5. Programs, three ways (~4.6 min)

### S5-1 · Three ways in
**VO:** You can also build WhyML programs, starting at different points of Why3's pipeline. One: build an untyped parse tree, as if you'd parsed a file, then let Why3 type it. You can build that tree bottom up, or top down with a builder. Two: build typed declarations directly. The parse tree is close to WhyML, but its errors are harder to trace, because they surface during typing. Typed declarations use more of Why3's internals, but a misused function is easier to pinpoint.

*Animation, slide S5-1 · Three ways in*
- **The device: a triptych.** The fifth signature opens. A hinged three-panel frame (*illustration*) opens. Left panel: *parse tree, bottom up* (a small tree drawn leaves first). Centre panel: *parse tree, top down* (the same tree drawn root first). Right panel: *typed declarations*. The left two panels share one caption at their foot: *then Why3 types it*.
- On "harder to trace" a small grey cloud gathers over the two left panels' captions; on "easier to pinpoint" a fine pointer appears on the right panel.
- On the last word the triptych's panels fold toward the centre and a label on the closed frame reads *a typed module: VCs, tasks, provers*.

### S5-2 · Bottom up: a goal
**VO:** Bottom up first. The modules Ptree and Ptree helpers give short builders: ident, qualid for qualified names, tconst, tapp. The module M1 uses int dot Int and states the goal two plus two equals four. Build the leaves, then the term, then a declaration, D prop with the goal kind, then the module: a name, nothing, and its declarations. Mind the order of the arguments: two plus two first, then four, or you've built four equals two plus two.

*Animation, slide S5-2 · Bottom up: a goal*
- **The device: a cairn built stone by stone.** A WhyML card (copied from the source):
  ```whyml
  module M1
    use int.Int
    goal g : 2 + 2 = 4
  end
  ```
  The code card (*corrected*: the source passes `[four ; two_plus_two]`):
  ```ocaml:ptree
  open Ptree  open Ptree_helpers
  let mod_M1 =
    let use_int_Int = use ~import:false (["int";"Int"]) in
    let g =
      let two = tconst 2 in
      let four = tconst 4 in
      let add_int = qualid ["Int";Ident.op_infix "+"] in
      let two_plus_two = tapp add_int [two ; two] in
      let eq_int = qualid ["Int";Ident.op_infix "="] in
      let goal_term = tapp eq_int [two_plus_two ; four] in
      Dprop(Decl.Pgoal, ident "g", goal_term)
    in (ident "M1",None,[use_int_Int ; g])
  ```
- On "Build the leaves" flat stones *2*, *2*, *4* lie on the ground (*illustration*). On "then the term" a stone *+* is set on the two 2's, then a stone *=* across *+* and *4*. On "a declaration" a capstone *goal g* goes on top; on "then the module" a cairn marker *M1* with a small *use int.Int* stone at its foot. Each stone lights its code line.
- On "Mind the order" the `[two_plus_two ; four]` argument shows the *corrected* tag; the stones *=*'s two sides briefly swap and swap back.

### S5-3 · Bottom up: a function
**VO:** A function needs a contract. Its spec is a record of ten fields: preconditions, postconditions, exceptional postconditions, reads, writes, alias, variant, and three flags. For M2, f of x requires x equals six, ensures result equals forty-two, and returns x times seven. The body is an application, the function is E fun with its binder and spec, and the declaration is D let. The other examples follow the same pattern: a reference, with ref and the bang operator from ref dot Ref, and an array, with get and set operators and a writes clause. Finally all modules go into one file value.

*Animation, slide S5-3 · Bottom up: a function*
- **The device: an abacus of ten rods.** A WhyML card (copied from the source):
  ```whyml
  module M2
    let f (x:int) : int
      requires { x=6 }
      ensures { result=42 }
     = x*7
  end
  ```
  Two code cards follow (*regrouped*: the source sets one spec field per line; *shortened* in the last line: two of the source's four modules):
  ```ocaml:ptree
  let int_type = PTtyapp(qualid ["int"],[])
  let mul_int  = qualid ["Int";Ident.op_infix "*"]
  let eq_symb  = qualid [Ident.op_infix "="]
  let mod_M2 =
    let use_int_Int = use ~import:false (["int";"Int"]) in
    let id_x = ident "x" in
    let result = ident "result" in
    let pre  = tapp eq_symb [tvar (Qident id_x); tconst 6] in
    let post = tapp eq_symb [tvar (Qident result); tconst 42] in
  ```
  ```ocaml:ptree
    let spec = {
      sp_pre = [pre];
      sp_post = [Loc.dummy_position,[pat_var result,post]];
      sp_xpost = []; sp_reads = []; sp_writes = []; sp_alias = [];
      sp_variant = []; sp_checkrw = false; sp_diverge = false; sp_partial = false;
    } in
    let body = eapp mul_int [evar (Qident id_x); econst 7] in
    let f = Efun(one_binder ~pty:int_type "x", None, pat Pwild,
                 Ity.MaskVisible, spec, body) in
    let f = Dlet(ident "f",false,Expr.RKnone, expr f) in
    (ident "M2",None,[use_int_Int ; f])
  let mlw_file = Modules [mod_M1 ; mod_M2]
  ```
- On "ten fields" a wooden abacus (*illustration*) stands at the right, ten rods labelled with the field names. On "requires x equals six" one bead slides across *sp_pre*; on "ensures" one bead across *sp_post*. The other eight rods stay empty; the three flag rods show *false*.
- On "a reference" a strip at the foot shows the two other WhyML headers as one-liners (copied from the source): `let f() : int … = let x = ref 42 in !x` with the names `qualid ["Ref";"ref"]` and `Ident.op_prefix "!"`; and `let f (a:array int) : unit … writes { a } … = a[0] <- 42` with `Ident.op_get ""`, `Ident.op_set ""` and `sp_writes = [tvar (Qident id_a)]`. On that last phrase the *sp_writes* rod gains a bead in a lighter shade (*the array example*).
- On "one file value" the `Modules [ … ]` line lights.

### S5-4 · Top down, with a builder
**VO:** Building bottom up means writing the innermost parts first. A builder lets you write a module in the order you'd read it: begin the module, use int and array, begin the let, add the precondition, the writes clause, the postcondition and the body, end the module, then get the file. In this functional builder, F, every step returns the new state. There's also an imperative builder, I, that keeps the state for you; it isn't thread-safe, and can't be used re-entrantly.

*Animation, slide S5-4 · Top down, with a builder*
- **The device: a zipper closing top to bottom.** A short card of names used below (copied from the source's array example):
  ```ocaml:ptree
  let ge_int         = qualid ["Int";Ident.op_infix ">="]
  let array_int_type = PTtyapp(qualid ["Array";"array"],[int_type])
  let length    = qualid ["Array";"length"]
  let array_get = qualid ["Array"; Ident.op_get ""]
  let array_set = qualid ["Array"; Ident.op_set ""]
  let id_a = Qident (ident "a")
  ```
  Then the builder card (*regrouped*: the source names `pre`, `post` and `body` on lines of their own):
  ```ocaml:ptree
  let mlw_file_F =
    let uc = F.create () in
    let uc = F.begin_module uc "M5" in
    let uc = F.use uc ~import:false ["int";"Int"] in
    let uc = F.use uc ~import:false ["array";"Array"] in
    let uc = F.begin_let uc "f" (one_binder ~pty:array_int_type "a") in
    let uc = F.add_pre uc (tapp ge_int [tapp length [tvar id_a]; tconst 1]) in
    let uc = F.add_writes uc [tvar id_a] in
    let uc = F.add_post uc (tapp eq_symb [tapp array_get [tvar id_a; tconst 0]; tconst 42]) in
    let uc = F.add_body uc (eapp array_set [evar id_a; econst 0; econst 42]) in
    let uc = F.end_module uc in
    F.get_mlw_file uc
  ```
- Beside the card, the WhyML of M5 (*illustration*: the source shows the same function as its array example, `module M4`) is written out inside a garment-shaped outline, top to bottom, and a zipper pull runs down the outline's front as each builder line lights: `module M5`, `use int.Int`, `use array.Array`, `let f (a:array int) : unit`, `requires { a.length >= 1 }`, `writes { a }`, `ensures { a[0] = 42 }`, `= a[0] <- 42`, `end`.
- On "every step returns the new state" each `uc` is outlined in turn. On "an imperative builder" the `uc =` prefixes fade off every line, leaving `I.begin_module "M6"; I.use …; …`; on "isn't thread-safe" a small amber note: *one module at a time; not re-entrant*.

### S5-5 · Print it, type it, and find the error
**VO:** Mlw printer prints a parse tree as WhyML text. Typing dot type mlw file types it, and returns the typed modules by name. If typing fails, it raises a located exception. But your tree's positions don't match any printed text. The fix: give every node its own position, with next pos, and when an error comes back, with marker prints the program with the error as a comment, just before the node it's about.

*Animation, slide S5-5 · Print it, type it, and find the error*
- **The device: a cinema seating chart.** The code card:
  ```ocaml:ptree
  let () = printf "%a@." (Mlw_printer.pp_mlw_file ~attr:true) mlw_file
  let _mods =
    try Typing.type_mlw_file env [] "myfile.mlw" mlw_file
    with Loc.Located (loc, e) ->
      let msg = asprintf "%a" Exn_printer.exn_printer e in
      printf "%a@."
        (Mlw_printer.with_marker ~msg loc (Mlw_printer.pp_mlw_file ~attr:true))
        mlw_file;
      exit 1
  ```
- On "positions" `dotGrid` (its only use in this part) lays a grid of dots across the right half: a seating chart, rows labelled *line 1 … 12*, seats *column 0 … 40* (*illustration*). The printed M2 text sits over the grid, faint.
- On "don't match any printed text" every node of the tree drops onto the same single seat at the chart's corner, *dummy position*, a pile of names on one dot.
- On "next pos" the nodes lift and each takes its own seat, one per dot, spread across the chart.
- On "with marker" one seat lights red; the printed text above it opens a line and shows `(* unbound symbol … *)` in amber just before the node (*illustration*: an example error message).

### S5-6 · Typed directly: find the parts
**VO:** The second way skips the parse tree. Read whole modules from the standard library with read module. Logic symbols come from a module's logical part, its theory's exports: that's where greater-or-equal lives. Program parts come from the module's program interface: the type ref, the function ref, and the bang operator that reads it.

*Animation, slide S5-6 · Typed directly: find the parts*
- **The device: a herb garden with two beds.** The code card:
  ```ocaml:typed
  let int_module : Pmodule.pmodule = Pmodule.read_module env ["int"] "Int"
  let ge_int : Term.lsymbol =
    Theory.ns_find_ls (Pmodule.mod_theory int_module).Theory.th_export
      [Ident.op_infix ">="]
  let ref_module : Pmodule.pmodule = Pmodule.read_module env ["ref"] "Ref"
  let ref_ns : Pmodule.namespace = Pmodule.mod_export_intf ref_module
  let ref_type : Ity.itysymbol = Pmodule.ns_find_its ref_ns ["ref"]
  let ref_fun : Expr.rsymbol = Pmodule.ns_find_rs ref_ns ["ref"]
  let get_fun : Expr.rsymbol = Pmodule.ns_find_rs ref_ns [Ident.op_prefix "!"]
  ```
- Two raised beds (*illustration*): the left bed labelled *logic: `mod_theory … th_export`*, the right *program: `mod_export_intf`*. On "greater-or-equal" a sprig labelled `>=` (`lsymbol`) is picked from the left bed. On "the type ref, the function ref, and the bang operator" three sprigs are picked from the right bed: `ref` (`itysymbol`), `ref` (`rsymbol`), `!` (`rsymbol`). The four sprigs lie in a row under the card.

### S5-7 · Typed directly: build and close
**VO:** The target is f two: given unit, it lets x be a ref to forty-two and returns bang x, with the postcondition result at least zero. Each piece is built typed: a constant of type int, an application of ref with its result type, a let, a read. c fun makes the function from its unit parameter and postcondition, and let sym binds it. Then create a module, use int and ref, and add the declaration with vc set to true: that generates its verification condition. Close the module, and split its theory into tasks, reversed, as before.

*Animation, slide S5-7 · Typed directly: build and close*
- **The device: litmus strips taking colour.** A WhyML card (copied from the source):
  ```whyml
  let f2 () : int
     requires { true }
     ensures { result >= 0 }
   = let x = ref 42 in !x
  ```
  Three code cards in turn (*corrected*: the source names the function `"f"`; and its task list is not reversed):
  ```ocaml:typed
  let d2 =
    let id = Ident.id_fresh "f2" in
    let result = Term.create_vsymbol (Ident.id_fresh "result") Ty.ty_int in
    let post = Ity.create_post result
        (Term.ps_app ge_int [Term.t_var result; Term.t_nat_const 0]) in
    let c0 = Expr.e_const (Constant.int_const_of_int 42) Ity.ity_int in
    let e = Expr.e_app ref_fun [c0] [] (Ity.ity_app ref_type [Ity.ity_int] []) in
  ```
  ```ocaml:typed
    let letdef, var_x = Expr.let_var (Ident.id_fresh "x") e in
    let bang_x = Expr.e_app get_fun [Expr.e_var var_x] [] Ity.ity_int in
    let body = Expr.e_let letdef bang_x in
    let arg_unit = Ity.create_pvsymbol (Ident.id_fresh "unit") Ity.ity_unit in
    let def, _rs = Expr.let_sym id
        (Expr.c_fun [arg_unit] [] [post] Ity.Mxs.empty Ity.Mpv.empty body) in
    Pdecl.create_let_decl def
  ```
  ```ocaml:typed
  let mod2 =
    let uc = Pmodule.create_module env (Ident.id_fresh "MyModule") in
    let uc = Pmodule.use_export uc int_module in
    let uc = Pmodule.use_export uc ref_module in
    let uc = Pmodule.add_pdecl ~vc:true uc d2 in
    Pmodule.close_module uc
  let my_tasks2 = List.rev (Task.split_theory (Pmodule.mod_theory mod2) None None)
  ```
- At the right, the function's tree (*illustration*) in grey outline for `let x = ref 42 in !x` and its postcondition, a blank strip of litmus paper hanging from each node. On "Each piece is built typed" each node's strip takes its colour as its piece is built: `42 : int`, `ref 42 : ref int`, `!x : int`, `result >= 0`. On "add the declaration with vc set to true" `saturation` (its only use) drives the whole tree from grey to full colour: everything in it now carries a type, and a small strip at its foot colours *f2'vc*.
- On "split its theory" the `List.rev` lights.

### S5-8 · A hook for inferred invariants
**VO:** One more thing you can do with a parse tree. Put the attribute infer on a let, and if your Why3 was built with loop-invariant inference, typing will infer invariants for its loops. To see them, register a hook. It's called with each while loop and its inferred invariant, right after inference. Your hook can print them, write them to a file, or keep them. Debug flags can print the same information.

*Animation, slide S5-8 · A hook for inferred invariants*
- **The device: a cuckoo clock.** A WhyML card (copied from the source):
  ```whyml
  let f [@infer] (x:ref int) : unit
    requires { !x <= 100 }
    ensures  { !x = 100 }
  = while (!x < 100) do
      variant { 100 - !x }
      incr x
    done
  ```
  The code card (*corrected*: the source's helper names, `mk_ident` and others, differ from the ones above; this card uses `ident`):
  ```ocaml:ptree
  let attr = ATstr (Ident.create_attribute "infer")
  let id = { (ident "f") with id_ats = [attr] }
  let inv_terms = ref []
  let () =
    Infer_loop.register_hook (fun invs ->
        inv_terms := List.map snd invs)
  ```
- On "register a hook" a cuckoo clock (*illustration*) hangs beside the code card, its pendulum labelled *typing*; a line from the card's `register_hook` runs to the little doors under the roof: the hook is the clock's cuckoo. On "right after inference" the doors spring open and the cuckoo comes out holding the inferred (expr, term) pairs, here one: *while loop ↔ `x <= 100`* (*illustration*: a plausible inferred invariant, not from the source).
- On "Debug flags" a small card: `Debug.set_flag Infer_loop.print_inferred_invs`, with two siblings faint below it.

---

## S6. Counterexamples through the library (~1.0 min)

### S6-1 · Name it, place it
**VO:** Provers can return counterexample models, and the library gives you them too. Two things are needed. A variable is shown only if its identifier has a model trace attribute, the name to show it by, and a location. Values with no location are not displayed. And the goal formula must carry the attribute v c colon annotation, with a location: Why3's own VC generation adds it, but a task you built yourself needs it added.

*Animation, slide S6-1 · Name it, place it*
- **The device: a pair of binoculars.** The sixth signature opens. Two code cards (the second *corrected*: the source never builds `atom_A`, `atom_B` again after redefining `prop_var_A`):
  ```ocaml:ce
  let make_attribute (name: string) : Ident.attribute =
    Ident.create_attribute ("model_trace:" ^ name)
  let prop_var_A : Term.lsymbol =
    let loc = Loc.user_position "myfile.my_ext" 28 0 28 1 in
    let attrs = Ident.Sattr.singleton (make_attribute "my_A") in
    Term.create_psymbol (Ident.id_fresh ~attrs ~loc "A") []
  ```
  ```ocaml:ce
  let atom_A : Term.term = Term.ps_app prop_var_A []
  let fmla2 : Term.term =   (* voluntarily wrong *)
    Term.t_implies atom_A (Term.t_and atom_A atom_B)
  let fmla2 : Term.term =
    let locs = [Loc.user_position "myfile.my_ext" 42 28 42 91] in
    let attrs = Ident.Sattr.singleton Ity.annot_attr in
    Term.t_attr_set ~locs attrs fmla2
  ```
- At the right, the round field of a pair of binoculars (*illustration*) over a scatter of variable labels: `A`, `B`, `tmp`, `i`. On "a model trace attribute … and a location" the focus wheel turns and `A` comes sharp at the centre, now labelled *my_A · line 28*. On "not displayed" `radialProgressiveBlur` (its only use) blurs the field outward from `A`: `B`, `tmp` and `i`, which have no location, blur out of reading.
- On "v c colon annotation" the goal `A -> A /\ B` at the field's top gains a tag `[@vc:annotation]` and a position *line 42*. A footnote: *the counterexample transformations then copy each variable to that line*.

### S6-2 · Reading and checking a model
**VO:** For display, the JSON format is the easiest to use. Take the prover result's models, pick the last non-empty one against the task's known declarations, and print it as JSON. Counterexamples can also be checked by executing the program: the checking functions run it with the model's values, classify what they find, and pick the best model.

*Animation, slide S6-2 · Reading and checking a model*
- **The device: a gold pan.** The code card (*corrected*: the source labels this output as CVC4 1.7, prints `result1` and reads `task2`'s declarations; this card reads one result against its own task):
  ```ocaml:ce
  let () = printf "@[A candidate counterexample is@\n%t@]@."
      (fun fmt ->
         match Check_ce.last_nonempty_model ~env ~known_map:(Task.task_known task2)
                 result2.Call_provers.pr_models with
         | Some m -> Json_base.print_json fmt (Model_parser.json_model m)
         | None -> fprintf fmt "unavailable")
  ```
- On "pick the last non-empty one" a prospector's pan (*illustration*) swirls a handful of model pebbles labelled *model 1 … model 3*; the empty ones wash over the rim, and the last one with values stays.
- On "checking functions" a three-step strip, names only (*schematic*): `Pinterp.mk_rac` → `Check_ce.models_from_rac` → `Check_ce.best_rac_result` → `print_model_classification`. On "pick the best model" the pebble in the pan gets a small label: *classified*.

---

## S7. For Why3's own developers, and close (~0.8 min)

### S7-1 · A better syntax error
**VO:** Last, a recipe for anyone working on Why3 itself. This line gives a bare syntax error. To give a better message, run the parser generator, Menhir, with interpret error, on the token sequence that fails: function, then let. It prints the parser state where the error happens. Append that to the handcrafted messages file, with a message that says what was expected, and the error explains itself.

*Animation, slide S7-1 · A better syntax error*
- **The device: a fortune cookie with a new slip.** A WhyML card, `function let int : int`, and under it an *example output* card: `syntax error`. A fortune cookie (*illustration*) sits beside it, cracked open, empty.
- On "Menhir, with interpret error" a command card (*example output*, paths shortened):
  ```text
  $ echo "decl_eof: FUNCTION LET" | menhir --interpret-error parser_common.mly parser.mly
  decl_eof: FUNCTION LET
  ##
  ## Ends in an error in state: 1113.
  ##
  ## pure_decl -> FUNCTION . function_decl list(with_logic_decl) [ … ]
  ##
  <YOUR SYNTAX ERROR MESSAGE HERE>
  ```
- On "Append that" the placeholder line is replaced by the new message, which is written on a paper slip and slid into the cookie: `expected function name must be a non-reserved uncapitalized identifier (token LIDENT_NQ), found "$0"`. The cookie closes; the file name `handcrafted.messages` labels the jar it goes into.
- On "explains itself" the *syntax error* card is replaced by the new message.

### S7-2 · Close
**VO:** That's Why3 from the inside: terms as typed values, tasks as lists that end in a goal, provers behind a driver, answers you can match on, and transformations and programs you build yourself. Anything the tools do, your program can do.

*Animation, slide S7-2 · Close*
- **Callback to the six signatures** from S0-2, as a bound book seen side on. Each signature's label lights in turn on its phrase. On the last line the book closes and the title *Why3 as a Library* settles over it.

---

**Storyboard notes (2026-12-16)**

- **Files.** In `part17/video/src`:
  - `script.mjs` (TITLE *Why3 as a Library*, SLUG `why3-guide-part17`, 8 chapters), with the narration in `script/p1.mjs` (chapters 0–3) and `script/p2.mjs` (chapters 4–7);
  - `cards.ts`: all 39 fenced code, type and output cards, extracted from this outline by script, so what is on screen is what `check/part17-api.py` type-checks;
  - `model.ts`: `negate` and `traverse` (the source's and the corrected one), the 16 butterflies' truth values, the `split_theory` order and each task's contents, the arithmetic in the examples and the spoken counts (eight answers, ten spec fields), all asserted at load. The three `check/part17-*.py` scripts were re-run and pass (668,541, 10 and 76 checks);
  - `scenes/_shared.tsx` (code-card wrapper, signatures, split-flap row, order spike), `a.tsx` (S0001–S0103), `b.tsx` (S0201–S0206), `c.tsx` (S0301–S0306), `d.tsx` (S0401–S0406), `e.tsx` (S0501–S0505), `f.tsx` (S0506–S0702), `index.ts` and `thumb.tsx` (the six signatures under the title).
  - `tools/meta.mjs` has the spoken-to-written caption forms (checked by printing them; `meta.mjs` itself was not run).
  - Storyboard page: `part17/storyboard/index.html`, with its stills in `part17/storyboard/stills/`.
- **Size.** 35 scenes, 267 stills (one per cue plus each scene's end). Narration is estimated at 17:19 including the three 4 s pauses; with gaps and chapter bumpers the timeline is **17:54** (from the text at 13.5 characters a second, no audio). The outline's 16.7 min left out the tool's punctuation pauses and the bumpers, so this is close to the 18-minute limit.
- **Narration tightened.** The outline's text as drafted came to about 18:20, so these were shortened:
  - S0-1 (the list of what a program can do), S0-2, S1-1, S2-4 (the three limits share one clause), S4-2, S4-4, S5-1, S5-4, S5-8 (opening sentences);
  - S2-1: the version string "Alt-Ergo, 2.6.0" is shown on the tag, not read out;
  - S2-6: the last sentence ("make sure the limits you pass are the ones you mean") and "One more thing about calling" are cut;
  - S1-2 gains "Then join the atoms: A and B implies A", so the wire links have their words.
  - Every point Appendix A lists is still covered. Spoken forms such as "P S app", "T app infer", "M L W printer" and "V C colon annotation" are mapped back for captions.
- **Deviations from the animation blocks:**
  - Notation: the series `Code` card has no option to set module paths in green or type names in amber, so OCaml cards use the series colours.
  - S0-1: the module names light as the narration reaches their jobs (formulas, tasks, provers, transformations, programs).
  - S1-3: the `Plemma` flag slides down its pole, tilts and fades, instead of tipping right over, which covered its neighbours.
  - S2-3: the struck-through `result1` appears over each `result2` for a beat, not above it.
  - S2-6: the three answered rows shrink to make room for the spike and stopwatch.
  - S3-1, S3-2: a small list of what `int.Int` exports lights `infix +`; the `goal_id4` line wears its *corrected* tag at the line's end.
  - S3-4, S3-5: the four jars stand in a shuffled order, so S3-4 doesn't give away the pause's answer; the cloth arrives in S3-5.
  - S3-6: the motif reads *prove_task … t* and *wait_on_call call*, since the call's four lines don't fit a repeat at a legible size. The ✓ is a round glyph on each jar.
  - S4-1: the rewrite rules are also listed under the code, each on its words.
  - S4-4: 16 butterflies, eight to a row: every value of A with P over three values of x.
  - S4-5: the corrected card arrives on "Cancelling", so the third doll is open by "fixes it". The caption says *found by testing random formulas*, with no script name.
  - S5-3: the two header one-liners stand in their own cards beside M2. S5-4: the imperative builder is a shortened copy of the source's listing. `use int.Int` and `use array.Array` share a line inside the jacket.
  - S5-5: a chart of 8 lines by 30 columns, not 12 by 41, so that each character of M2 fits a seat.
  - S7-1: the message is drawn under the Menhir output and on the result card; the slip that goes into the cookie just says *new message*.
- **Effects** (each once, with the outline's meaning, no swaps): `lines` S1-1, `pixelDissolve` S3-4, `tile` S3-6, `dotGrid` S5-5, `saturation` S5-7, `radialProgressiveBlur` S6-1.
  - `tile` mirrors every other repeat, so the paper's pattern is symmetric and the words are printed over it.
- **`series.tsx`:** not edited. One limit left as it is: `Code` colours line by line, so the two-line `~desc` string in S4-2 isn't coloured as a string.

---

**Video (2026-12-17).** `out/why3-guide-part17.mp4`, 16:27, 1920×1080 at 30 fps, 8 chapters, 35 scenes. It was voiced by Clyde on eleven_v4 (about 13,067 characters). The storyboard was rebuilt at the voiced timing (267 stills). The three countdowns are silent, and only the ring moves during them. The transcript check heard 'M2' as 'N two', so S5-3 says 'the second module'. S1-3, S3-3, S5-1 and S7-1 gained a closing sentence or an earlier cue so their last pictures can be read, and the seating plan on S5-5 has fainter dots behind its letters. It plays from `deck/`.

## Appendix A: Coverage

How: **S** spoken, **O** on screen, **B** both.

| Point | Page | Slide(s) | How |
|---|---|---|---|
| The library can be linked from your own OCaml code; the tools are built on it | 130 | S0-1 | B |
| The library must be installed (install route) | 130 | — | *dropped*: install detail (installing is covered where Why3 itself is installed) |
| Full API reference is online | 130 | — | *dropped*: pure reference (a URL); the video points to the module names instead |
| Example code ships in the distribution's examples directory | 130 | S4-6 | S (no path on screen) |
| `open Why3`; `Term.t_true`, `t_false`, `t_or` | 130 | S1-1 | B |
| One type `term` for terms and formulas | 130 | S1-1 | B |
| `Pretty.print_term`; `Format.printf` with `%a` | 130 | S1-1 | B |
| Compile with `ocamlfind ocamlc -package why3 -linkpkg` | 130 | S1-1 | B |
| Output `formula 1 is: true \/ false` | 130 | S1-1 | O |
| Variables must be declared: `create_psymbol (Ident.id_fresh "A") []` | 130 | S1-2 | B |
| `lsymbol` = function and predicate symbols ("logic symbols") | 130 | S1-2 | B |
| `ps_app` builds an atom; `t_and`, `t_implies`; output `A /\ B -> A` | 131 | S1-2 | B |
| Concrete syntax forbids capitalised symbol names; the library doesn't enforce it | 131 | S1-2 | B |
| A prover is given a task; tasks built incrementally with `add_*_decl` | 131 | S1-3 | B |
| Empty task is `None` | 131 | S1-3 | B |
| `create_prsymbol`; `prsymbol` names propositions | 131 | S1-3 | B |
| `add_prop_decl` kinds `Paxiom`, `Plemma`, `Pgoal`; lemmas not allowed in tasks | 131 | S1-3 | B |
| `Pretty.print_task` | 131 | S1-3 | O |
| `add_param_decl` for abstract predicate symbols A and B | 131 | S1-3 | B |
| Printed tasks (`theory Task … goal Goal2 …`) | 132 | S1-3 | O |
| Configuration from `why3.conf` written by `why3 config` or the IDE's prover detection | 132 | S2-1 | B (the IDE route spoken as "the configuration") |
| `init_config None`, `get_main`, `get_provers` | 132 | S2-1 | B (`get_provers` on screen in S2-1's crate caption and in Appendix B's mock) |
| Default limits from `timelimit`/`memlimit` with `empty_limits` | 132 | S2-1 | B |
| `Mprover` map; prover record: name, version, alternative | 132 | S2-1 | B |
| `parse_filter_prover`, `filter_provers`, `is_empty`, `max_binding` (latest version) | 132–133 | S2-1 | B |
| A specific version `"Alt-Ergo,2.6.0"` with a fallback | 133 | S2-1 | B |
| Drivers depend on the standard theories: `Env.create_env (Whyconf.loadpath main)` | 133 | S2-2 | B |
| `Driver.load_driver_for_prover`; error via `Exn_printer` | 133 | S2-2 | B (handler named as shortened) |
| `Driver.prove_task ~limits ~config ~command driver task`; `wait_on_call` | 133 | S2-2 | B |
| `print_prover_result ?json:None` | 133 | S2-2, S3-6 | O |
| The "naive call may never return" warning | 133 | S2-6 | B (with the correction) |
| `resource_limits` fields: time (s), memory (MB), steps | 133 | S2-3 | B |
| `prover_result` fields; `pr_steps` −1 if unknown; `pr_models` | 134 | S2-3 | B |
| The eight `prover_answer` constructors and their meanings | 134 | S2-4, S2-5, S2-6 | B |
| Raising the time limit for one call: `{ limits with limit_time = 10. }` | 134 | S2-3 | B |
| `print_prover_answer`, `pr_time`, `pr_steps` in a printf | 134 | S2-3 | O |
| Output `On task 1, alt-ergo answers Valid (0.01s)` | 135 | S2-2 | O |
| Term builders statically guarantee well-typed terms | 135 | S3-1 | B |
| `t_nat_const`; `Env.read_theory env ["int"] "Int"`; `ns_find_ls … th_export ["infix +"]` | 135 | S3-1 | B |
| `t_app_infer` infers and checks types; `fs_app` with explicit type; `t_equ` | 135 | S3-1 | B |
| A task using integers needs `Task.use_export task int_theory` | 135 | S3-1 | B |
| `["infix *"]`, `["infix >="]` | 135 | S3-2 | B |
| `create_vsymbol` with `Ty.ty_int`; `t_var` | 135–136 | S3-2 | B |
| `t_forall_close [var_x] [] f` (triggers) | 136 | S3-2 | B |
| Theory building: `create_theory` (`theory_uc`), add declarations, close | 136 | S3-3 | B |
| `Decl.create_prop_decl`, `Theory.add_decl`, `Theory.add_param_decl`; reusing a goal id | 136 | S3-3 | B (reuse shown on screen) |
| Using a theory: `open_scope` + `use_export` + `close_scope ~import:true` helper | 136 | S3-3 | B |
| `close_theory`; `print_theory` and its output | 137 | S3-3 | B |
| `split_theory th None None`: all tasks at once | 137 | S3-4 | B |
| Tasks returned in reverse order; `List.rev` | 137 | S3-5, S3-6 | B |
| Printing tasks with a fold (`== Task %d ==`) | 137–138 | S3-6 | *dropped* as a separate listing: duplicate of `print_task`; the loop shown is the prover loop instead |
| Running provers on those tasks "exactly as above" | 138 | S3-6 | B |
| `negate`: ¬ pushed below ∧, ∨, ∀, ∃; `true`/`false`; double negation | 138 | S4-1 | B |
| `t_open_quant` / `t_close_quant`, `t_exists`, `t_forall`, `t_not` | 138 | S4-1 | B |
| `traverse` with `t_map` | 138 | S4-1, S4-2 | B |
| `Trans.goal`, `Trans.register_transform` with `~desc`; available in the IDE | 138 | S4-2 | B |
| Existing transformations' source code is in Why3's sources | 138 | — | *dropped*: a source path; S4-2 says registered transformations sit with the built-in ones |
| Sessions from OCaml: see an example program | 138 | S4-6 | B |
| Two ways to build programs: untyped tree then typing, or typed declarations directly; trade-offs | 139 | S5-1 | B |
| `Ptree` and `Ptree_helpers` | 139 | S5-2 | B |
| M1: `use ~import:false`, `tconst`, `qualid`, `tapp`, `Dprop`, module triple | 139 | S5-2 | B |
| `ident` builds an identifier, optionally with attributes and location | 139 | S5-2, S5-8 | B |
| M2: `PTtyapp`, `tvar (Qident …)`, the ten-field `spec` record, `Efun`, `one_binder`, `pat Pwild`, `Ity.MaskVisible`, `Dlet`, `Expr.RKnone` | 140 | S5-3 | B (fields on screen, spoken as groups) |
| M3: `ref`, `Ident.op_prefix "!"`, `Elet`, `unit_binder`, `eapply` | 140–141 | S5-3 | B (as a one-liner; `Elet`, `unit_binder`, `eapply` on screen only in Appendix B's mock) |
| M4: arrays, `Ident.op_get ""`/`op_set ""`, `sp_writes`, `length` | 141–142 | S5-3, S5-4 | B |
| `Modules [ … ]` | 142 | S5-3 | B |
| Top-down functional builder `F` | 142–143 | S5-4 | B |
| Imperative builder `I`; not thread-safe, not re-entrant | 143 | S5-4 | B |
| `Mlw_printer.pp_mlw_file ~attr:true` | 143 | S5-5 | B |
| `Typing.type_mlw_file env [] "myfile.mlw" file` → modules by name | 143 | S5-5 | B |
| Errors as `Loc.Located`; positions don't match printed code; `next_pos`, `with_marker` | 143 | S5-5 | B |
| Tasks from typed modules (`Wstdlib.Mstr.fold`, `mod_theory`, `split_theory`), then prover calls | 144 | S5-7 | B (the fold over all modules: *dropped* as a listing, duplicate of S3-6's pattern; the single-module version shown) |
| `[@infer]` attribute; needs a build with loop inference; `ATstr`, `id_ats` | 144–146 | S5-8 | B |
| Helpers `mk_ewhile`, `pat_var`, the loop-building code of the infer example | 145–146 | S5-8 | *dropped* as a listing: a duplicate of S5-3's pattern with a while loop; the WhyML is shown |
| Debug flags via `Debug.set_flag` | 146 | S5-8 | B |
| `Infer_loop.register_hook`: `(expr * term) list -> unit`; print, file, save | 146 | S5-8 | B |
| Invariants inferred only during `Typing.type_mlw_file` | 146 | S5-8 | B |
| Typed declarations: `Pmodule.read_module`; logic from `mod_theory … th_export`, programs from `mod_export_intf`; `ns_find_its`, `ns_find_rs` | 147 | S5-6 | B |
| `Expr.e_const`, `e_app`, `let_var`, `e_var`, `e_let`; `Ity.ity_app`, `create_post`, `create_pvsymbol`; `c_fun`, `let_sym`, `Pdecl.create_let_decl` | 147–148 | S5-7 | B |
| `create_module`, `use_export`, `add_pdecl ~vc:true`, `close_module` | 148 | S5-7 | B |
| Counterexamples via the API: `model_trace:` attribute and a location; values without a location are not shown | 149–150 | S6-1 | B |
| `Ident.id_fresh ~attrs ~loc`; `Loc.user_position` | 149–150 | S6-1 | O |
| `[@vc:annotation]` (`Ity.annot_attr`) and a location on the goal; `t_attr_set` removes existing attributes | 150 | S6-1 | B (removal on screen as a code comment in Appendix C; spoken no) |
| The counterexample transformations duplicate variables at the VC line | 150 | S6-1 | O |
| JSON output: `Check_ce.last_nonempty_model`, `Model_parser.json_model`, `Json_base.print_json` | 150 | S6-2 | B |
| Checking counterexamples: `Pinterp.mk_rac`, `Rac.Why.mk_check_term_lit`, `models_from_rac`, `best_rac_result`, `print_model_classification` | 150–151 | S6-2 | B (names on screen; the `why_prover` argument *dropped*: an option detail) |
| Giant-step-only RAC: `get_rac_results ~only_giant_step`, `strategy` parameter | 151 | — | *dropped*: an option detail, and its prose and code name different functions (Appendix C) |
| JSON structure is described elsewhere | 150 | — | *dropped*: a cross-reference |
| Syntax-error message recipe: Menhir `--interpret-error` on a token sequence; append to `handcrafted.messages` with a message | 194 | S7-1 | B |

89 rows. 5 dropped entirely: an install detail, the online API reference (a URL), a source-tree path, the giant-step-only checking option (an option detail whose prose and code disagree), and a cross-reference. 4 partly dropped, the point itself covered: three duplicate listings (the task-printing fold, the fold over all typed modules, the infer example's loop-building code) and one option argument (`why_prover`). No important point is dropped.

---

## Appendix B: Checks

Run with `python3 -I` from `products/why3-guide/`. OCaml 5.4 is present on this machine (`which ocaml`); Why3 is not installed and was not installed.

| Script | What it checks | Result |
|---|---|---|
| `check/part17-negations.py` | Re-implements `negate` and `traverse` exactly as the source writes them, on a small formula type (true, false, atoms, unary predicates, not, and, or, implies, iff, forall, exists over a three-element domain), with `t_map` and the quantifier opening modelled. 4,000 random formulas (seed 17), 332,267 valuations: the truth value never changes, with the source's `traverse` or the fixed one. **Pause S4-3: `not (A /\ forall x. P x)` → `not A \/ (exists x. not P x)`.** `not (A -> B)` is left as it is. Shape (negations only on atoms, implications and equivalences): 3,889 of 4,000 with the source's `traverse`; all 111 failures contain three or more directly stacked negations, and the minimal case is `not not not (B /\ C)` → `not (B /\ C)` (**S4-5**); two stacked negations are handled. With the one added case: 4,000 of 4,000. | 668,541 checks pass |
| `check/part17-tasks.py` | Simulates tasks as linked lists of declarations (`None` = empty; each `add_*_decl` and `use_export` pushes one declaration), refusing `Plemma` in a task; prints task1 and task2 in the source's output shape (goal names capitalised, as the task output shows). Simulates the theory and `split_theory` as a fold that conses each goal's task onto an accumulator, which is how a reversed result arises (the source states the reversal; the fold is a model of it): **pause S3-5: the first task returned is goal4's**; after `List.rev`, goal1 … goal4; goal3's task holds A, B, int.Int, goal3 and no earlier goal. The typed example, without `List.rev`, would print goal4 first. | 10 checks pass |
| `check/part17-api.py` | Extracts every `ocaml:<group>` card from this outline, in order (29 cards: api 15, ptree 7, typed 4, ce 3), and type-checks them with `ocamlfind ocamlc` (OCaml 5.4) against a mock `Why3` library written from the signatures the source states: `Task.task = task_hd option`, the `resource_limits`, `prover_result` and spec records, `prover_answer`, the labelled arguments of `prove_task`, `close_scope ~import`, `add_pdecl ~vc`, the `Ptree` constructors and the builders. Groups: `api` (S1–S4, 136 lines), `ptree` = api + S5-2…S5-5, S5-8 (202 lines), `typed` = api + S5-6, S5-7 (166 lines), `ce` = api + S6 (155 lines): all type-check. Also: every card ≤ 12 lines; the names in the three `ocaml-types` cards equal the mock's; no long arrow or one-half glyph; names shown or spoken outside the cards (`get_provers`, `Elet`, `unit_binder`, `eapply`, `Debug.set_flag`, `next_pos`, `fs_app`, `Paxiom`, `Plemma`) exist in the mock. The uncorrected source lines are rejected: `goal_id4` unbound; the infer example's `mk_ident` unbound against the untyped-tree helpers, and its module pair the wrong shape for `Modules`; the counterexample checker's `pm` unbound. The `result1` printf slip type-checks: it is a logic slip, caught by reading. | 76 checks pass |

What the mock cannot check: that the real Why3 1.9 signatures match the source's (for example the order of `prove_task`'s labelled arguments, or whether `Modules` takes pairs or triples), and anything about running provers. The mock follows the source's listings in 11.1–11.9.3 and 11.9.5; where two listings disagree, Appendix C says which one the mock follows.

---

## Appendix C: Source notes and corrections

Listing bugs (each checked by `check/part17-api.py` where a type checker can see it):
1. **Second prover call prints the first result** (p. 134): the `result2` listing's printf reads `result1.Call_provers.pr_answer`, `result1…pr_time`, `result1…pr_steps`. *Corrected* on screen (S2-3).
2. **Printed output doesn't match the printf** (pp. 134–135): the format string is `"On task 2, Alt-Ergo answers %a in %.2f seconds, %d steps"`, but the shown output is `On task 2, alt-ergo answers Valid in  0.01 seconds`: no steps, lower-case `alt-ergo`, a double space. The task 1 output likewise says `alt-ergo` where its printf says `Alt-Ergo`. Shown only as *example output* for task 1 (S2-2).
3. **`task 2 created:` vs `task 2 is:`** (pp. 131–132): the printf and the shown output disagree. The card prints what the output shows (S1-3).
4. **`goal_id4` is never defined** (pp. 136–137): used in `decl_goal4`, defined nowhere. *Corrected* (S3-2).
5. **Goal names change case** (pp. 132, 137): `id_fresh "goal1"` prints as `Goal1` in the task output but as `goal1` in the theory output. Both shown as the source prints them; not explained in the video.
6. **The "naive" call** (p. 133): the prose says the call "may never return if the prover runs without time limit" and that `prove_task` "has an optional parameter limit"; the call shown already passes `~limits`, and the parameter's name is `limits`. The narration states the point without the word "naive" (S2-6).
7. **`StepLimitExceeded` is not described**, and `HighFailure` is described without its string argument (p. 134), while the type gives it one. The video describes step limits from the `limit_steps` field and shows `HighFailure of string` (S2-4). `limit_steps` itself is not described either (p. 133).
8. **M1 builds `4 = 2 + 2`** (p. 139): the comment and WhyML say `2 + 2 = 4`, but the code passes `[four ; two_plus_two]`. *Corrected* (S5-2).
9. **Two spellings of equality**: M1 uses `qualid ["Int"; Ident.op_infix "="]`, while M2 and M4 use `qualid [Ident.op_infix "="]` (p. 140). Both are kept as the source has them; noted, not narrated.
10. **The loop-inference example's helpers** (pp. 144–146) are said to be "exactly as in" the untyped-tree example, but are named `mk_ident`, `mk_qualid`, `mk_tapp`, `mk_expr`, `mk_evar`, `use_import`, `param1`, and the module is a pair `(mk_ident "M1", [...])` where the earlier example uses a triple `(ident "M1", None, [...])`. *Corrected* to the earlier helpers in S5-8. The text also has a slip ("define the some helper functions").
11. **Typed example: `f2` vs `"f"`, and no reversal** (pp. 147–148): the WhyML is `let f2 ()`, the code names it `"f"`; `my_tasks` is `Task.split_theory … None None` without `List.rev`, so its tasks print in reverse, unlike the theory example. *Corrected* (S5-7).
12. **Counterexample listing** (p. 150): its comment and printf say CVC4 1.7, where every call before uses Alt-Ergo; it prints `result1` (task 1's result) as "On task2" and reads models from `result1` against `task2`'s known declarations; `prop_var_B` is never given a model trace or location, and `atom_A`, `atom_B` aren't rebuilt from the new `prop_var_A`. *Corrected* to one result and its own task (S6-1, S6-2). The sentence "will probably trigger the creation of an identifier (for the left value) in a user subsequent tasks" is garbled.
13. **Counterexample checking** (pp. 150–151): `pm` and `models` are used but never defined; the prose names `Check_ce.get_rac_results`, `select_model_from_giant_step_rac_results` and `best_non_empty_giant_step_rac_result`, but the code calls `models_from_giant_step` and `best_giant_step_result`. Shown only as a names-only *schematic* (S6-2).
14. **`traverse` misses stacked negations** (p. 138): `Tnot t -> t_map traverse (negate t)` never re-examines the root of `negate t`, so `not (not (not (B /\ C)))` yields `not (B /\ C)`. Found by `check/part17-negations.py`. *Corrected* with one added case (S4-5). Not a typing error, so `part17-api.py` cannot see it.

Other notes:
- `negate` deliberately leaves implications and equivalences under a `not` (its last case); the prose says it pushes below "a conjunction, a disjunction or a quantifier", which matches. Said in S4-1.
- The F builder listing (pp. 142–143) has no explicit end to the `let` before `end_module`; the card copies it as written, and the narration doesn't claim more.
- The source's examples use Alt-Ergo 2.6.0; the crate's other records in S2-1 are *illustration*.
- The menhir command line uses source-tree paths (`--base src/parser/parser`, `src/parser/…`); S7-1 shows file names only, labelled *paths shortened*.
- "A goal is not an assumption in later tasks" (S3-4) is how Why3 defines a task (declarations plus one goal); the source's task output for this theory isn't shown, so the jars are *illustration*.

---

## Appendix D: Devices rejected because earlier outlines used them

Grepped the device lines of Parts 1–11 (`partN/OUTLINE.md`) and the series brief's taken list.

| Rejected device | Used by | Used here instead |
|---|---|---|
| Dispatch office / dispatch form (calling provers) | Part 1 | a kitchen order spike (S2-2) |
| Drawer (Task tab) | Part 1 | a kebab skewer for a task (S1-3) |
| Jack panel, plug strip (provers, drivers) | Parts 1, 10 | a crate of vinyl records (S2-1), a driver sheet slipped in as liner notes (S2-2) |
| Result bins, scorecard (prover answers) | Parts 1, 2 | a split-flap board (S2-4) |
| Daybook / ledgers (recording attempts) | Part 1 | a bookmark ribbon for sessions (S4-6) |
| Wishbone, scissors (splitting) | Parts 1, 4 | the sandcastle crumbling into jars (S3-4) |
| Lasso, rope barrier, cloche (binding a variable) | Parts 5, 7, 6 | a drawstring pouch (S3-2) |
| Type case, keycaps (symbols) | Part 5 | a glassblower's beads (S1-2) |
| Tile floor (one module, many instances) | Part 8 | `tile` as a wallpaper motif for a loop (S3-6) |
| Dot hops, dotGrid as a number line | Parts 2, 7 | `dotGrid` as a seating chart of positions (S5-5) |
| Flat-pack kit, three-floor building (building things) | Part 7 | a sandcastle (S3-3), a cairn (S5-2) |
| Stamp album, ticket punch (registering) | Parts 9, 10 | a fingerpost (S4-2) |
| Branch with sap, derivation tree, sanding block (rewriting a formula) | Parts 9, 10 | a mole burrowing (S4-1) |
| Negation cap (negation) | Part 11 | a mole's `¬` mounds (S4-1), nesting dolls (S4-5) |
| Paper dolls (copies of a shape) | Part 9 | nesting dolls (S4-5) |
| Fireflies, spotlight, magnifying lens (focusing on part of a picture) | Parts 9, 6, 10 | a pair of binoculars (S6-1) |
| Fossil dig, dowsing rod (finding something) | Parts 9, 10 | a gold pan (S6-2) |
| Phrasebook, bureau de change (translation) | Parts 6, 10 | a driver sheet (S2-2) |
| Pressed flower, die-cut XML (session records) | Part 11 | a bookmark ribbon (S4-6) |
| Developing photograph, tint (colour arriving) | Parts 4, 10 | litmus strips with `saturation` (S5-7) |
| Paint-by-numbers (filling regions) | Part 8 | litmus strips (S5-7) |
| Muffin tin, ice-cube tray, egg carton (fixed slots) | Parts 9, 10 | an abacus (S5-3) |
| Forked path, tributaries (alternatives) | Parts 5, 1 | a triptych (S5-1) |
| Zip line (top to bottom) | Part 9 | a zipper (S5-4) |
| Guestbook, filter bar | Parts 7, 11 | flicking through the record crate (S2-1) |
| Seven-segment, odometer (readouts) | Parts 8, 4 | a split-flap board (S2-4) |
| Timeline scrubber, egg timer (waiting) | Parts 11, 9 | a stopwatch on the spike (S2-6) |
| Seed packet (planting) | Part 8 | a herb garden's two beds, for picking (S5-6) |
| Phone book, atlas (look-ups) | Parts 8, 6 | a herb garden (S5-6) |
| Tea bag, sugar cubes (dissolving) | Parts 9, 10 | grains settling into jars (S3-4) |
| Erratum slip (corrections) | Part 8 | the *corrected* tag on code cards (recurring element, not a device) |
| Wine rack | Part 14 | a crate of vinyl records (S2-1) |
| Ship in a bottle | Part 16 | a sandcastle (S3-3, S3-4) |
| Street of lamps | Part 15 | a tray of pinned butterflies (S4-4) |
| Stained glass | *Seen from Outside* | litmus strips (S5-7) |
| Fishing line | Part 13 | a cuckoo clock (S5-8) |
| Camera viewfinder | Part 13 | a pair of binoculars (S6-1) |

Also avoided, for the parallel parts of this batch: magnifiers and probes for counterexamples (Part 12), presses and moulds for extraction (Part 13), pointers and arrows for C (Part 14), passports and translators for other input formats (Part 15), workbenches and hand tools for interactive provers (Part 16). Earlier non-series devices avoided: conveyors, VERIFIED stamps, status-chip rows, a train of cars, staircases, lidded boxes, a plate dispenser.
