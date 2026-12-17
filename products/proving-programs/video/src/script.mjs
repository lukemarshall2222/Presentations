// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Three Ways to Trust Code";
export const SLUG = "proving-programs";
export const CHAPTERS = ["Cold open","The shared skeleton","Running example and the trap","CBMC","Kani","Verus","Creusot","Lean","Synthesis","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Is this correct?",
  "vo": "Here's a tiny function. {type} It adds up the numbers from one to n. {ask} Is it correct? {tests} We could test it. Six tests... six passes. {pull} But a thirty-two bit input has about FOUR billion possible values... {six} and we checked six. {rest} Every other point on this line is an input nobody tried."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Three doors",
  "vo": "Computer scientists have built three very different machines for closing that gap. {d1} One searches every case. {d2} One turns the program into math. {d3} And one asks you to write the proof yourself. {open} Let's open each door... and look at the gears."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Five stages every tool shares",
  "vo": "Under the hood, every one of these tools does the same five things. {prog} Represent the program. {prop} Represent the property. {q} Combine them into a question. {eng} Hand the question to an engine. {verdict} And report what it says. {inside} What differs, and what this whole video is about... is what goes INSIDE each box."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "A tiny vocabulary",
  "vo": "Before we open any doors, a tiny vocabulary. {triple} P, C, Q. If P holds before C runs, then Q holds after. That's the whole idea. {tags} Properties come in a few shapes. {pre} Preconditions, true on entry. {inv} Loop invariants, true on every pass. {asrt} Assertions, true at one line. {post} And postconditions, true on return. {engines} Two engines will keep showing up. {sat} SAT solvers, for true-or-false puzzles... {smt} and S-M-T solvers, which add integers, arrays and functions. {note} One naming note: tools like Verus and Creusot are usually called deductive verifiers. They're built ON automated theorem provers."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Where does the property live?",
  "vo": "Here's the question to hold on to. {ask} Where does the property LIVE? {mc} For model checkers... inside the code. {dv} For deductive verifiers, at the function's edges. {pa} For proof assistants, the property is a type. {hold} Each tool answers it differently, and each answer changes everything downstream."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Gauss pairs the numbers",
  "vo": "First, a running example, and a classic trick. {nums} Add up one to ten. {pair} Pair the first number with the last... {pair2} the second with the second-to-last. {eleven} Every pair adds to eleven, {five} and there are five pairs: fifty-five. {formula} In general: n times n plus one, over two."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "The spec, and a trap",
  "vo": "So here's our function again, {spec} and here's the claim every tool will try to establish. {flip} Two times s... equals n times n plus one. {trap} And there's a trap hiding in this code. {see} We won't spring it yet. Let's see which tools do."
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "Meet CBMC",
  "vo": "Behind the first door: the model checkers. {card} Meet C-B-M-C, the C Bounded Model Checker... the veteran of the family. {origin} It grew out of academic research in the early two-thousands. {does} And the deal is simple: you hand it C code and a bound, and it tries EVERY path within that bound. {famous} Today it checks real industrial C, like the libraries inside Amazon Web Services."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "The harness: every input at once",
  "vo": "To ask C-B-M-C a question, you write a harness. {harness} It looks like an ordinary C function. {nondet} But this isn't one input. Non-det stands for EVERY input, all four billion of them, at once. {assume} Assumptions prune that space: here, n is at most a hundred. {assert} And this is the claim. Notice... it's just another statement in the program. {caption} The property lives INSIDE the code."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "C becomes a GOTO program",
  "vo": "First, C-B-M-C compiles the C into a GOTO program: {morph} a flat list of instructions, with guarded jumps. {jumps} The loop turns into jumps: if i is not below n, jump past the end... otherwise, jump back to the top. {assume} The assumption becomes an ASSUME instruction. {assert} The assertion becomes an ASSERT... in the very same list. {overflow} Now switch on overflow checking, and new assertions appear that we never wrote. They're just more instructions. {caption} One graph holds the code, AND its properties."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Unwinding the loop",
  "vo": "But a loop can't live inside a formula... so C-B-M-C gets rid of it. {cut} It cuts the back-edge, {copy} and copies the body, k times, stacked like cards. With n up to a hundred, a hundred copies will do. {unwind} At the bottom, it adds one more check: the unwinding assertion. Did we unroll FAR enough? {caption} If not, C-B-M-C tells you. No invariant needed... just copying."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Symbolic execution: time becomes names",
  "vo": "Now C-B-M-C runs the unrolled program... symbolically. {same} The trouble is that s means different things at different moments. {fresh} So every assignment gets a fresh name: s zero, s one, s two. {guard} Branches become guards, {merge} and where two paths meet, a choice: if g, this value... else, that one. {caption} Time has been turned into names. The program is now a list of equations."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "The question: C ∧ ¬P",
  "vo": "All the equations gather into one block. {gather} Call it... C. {P} The assertion, P, sits right beside it. And then comes the key move. {flip} C-B-M-C flips the property... over. {formula} It never asks, \"is this ALWAYS true?\" {caption} It asks the solver: find me a way to make it FALSE."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "Bit-blasting and the SAT solver",
  "vo": "Zoom in on one variable. {wires} A thirty-two bit number is really just... thirty-two wires. {gates} Addition becomes a little circuit of gates, {rain} and the gates become clauses: TENS of thousands of tiny \"or\" statements. {eat} A SAT solver eats them all. {sat} If it finds an assignment that satisfies every clause, the bits snap back into numbers, and you get a step-by-step trace, straight to the bug. {unsat} If it can't, you get a proof that no bug exists... at least, within the bound."
 },
 {
  "id": "F15",
  "ch": 3,
  "ti": "Beyond the horizon · Meeting Point #1",
  "vo": "So what did we actually prove? {lit} Every input up to a hundred was checked: not sampled... EXHAUSTIVELY. {trap} But the overflow lives out past the horizon, at ninety-two thousand, six hundred and eighty-two. {drop} Drop the bound, and the loop needs four BILLION copies. {hot} The machine simply can't keep up. {lesson} A bounded proof is exhaustive within its bound... and the bound is a choice. {mp} So here's where C-B-M-C lands. Code becomes constraints, and the solver hunts for a bug."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "Meet Kani: a familiar harness",
  "vo": "Meet Kani... C-B-M-C's younger sibling, built for Rust. {card} It started at A-W-S, it runs on top of C-B-M-C, and it checks real Rust, unsafe code included. {harness} A Kani harness looks just like a unit test. {any} Except for one thing: kani any means ANY value at all. {assume} And kani assume narrows the inputs... here, to n up to a hundred. {twins} If this looks familiar, it should. It's the same idea as C-B-M-C's nondet and assume, {caption} just with a Rust accent."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "A new front door, and free properties",
  "vo": "{rust} Rust code goes through the normal compiler first, {rustc} so types and borrows are already checked. {mir} Kani takes Rust's mid-level I-R, called M-I-R, {goto} and translates it into a go-to program. {cbmc} From there, it's C-B-M-C all the way down. Unwinding, S-S-A, bits, the SAT solver: everything we just watched. {free} And Rust brings properties for free. {p1} Arithmetic overflow. {p2} Indexing out of bounds. {p3} Unwrapping a None. {p4} Undefined behaviour in unsafe code. {panic} In Rust, a panic... is a property violation."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "Springing the trap in a smaller world",
  "vo": "Now, shrink the world. {u8} Make it eight bits instead of thirty-two. {run} Kani answers in a blink. {cex} Counterexample: n equals twenty-three... attempt to add with overflow. {fits} Twenty-two fits: the sum is two hundred and fifty-three. {over} Twenty-three doesn't: two hundred and seventy-six won't fit in eight bits. {brill} Model checkers are brilliant at finding bugs in small worlds. {test} And with concrete playback, the counterexample becomes a unit test you can run."
 },
 {
  "id": "F19",
  "ch": 4,
  "ti": "A bridge · Meeting Point #1 + Rust",
  "vo": "{contracts} Kani is starting to borrow an idea from the next family: function contracts, {loops} and loop contracts... both still experimental. {describe} The idea is to DESCRIBE what code does, instead of exploring everything it might do. {freeze} For now, Kani lands where C-B-M-C did: one formula for the solver, {rust} with Rust's semantics supplying properties for free."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "Meet Verus: describe, don't explore",
  "vo": "Meet Verus, from a different family entirely. {card} It grew out of C-M-U and Microsoft Research, in the Dafny tradition. {contract} You state what each function requires, and what it ensures... and Verus proves it. For every input. With no bounds. {line} Remember the number line? {search} A model checker sweeps a searchlight across it, one bounded region at a time. {n} Verus does something else. {brace} One symbol, n, stands for every point at once. {caption} Instead of exploring executions... we describe them."
 },
 {
  "id": "F21",
  "ch": 5,
  "ti": "Three modes, and erasure",
  "vo": "{code} Verus code lives in three worlds. {exec} Code that runs, in blue. {spec} Math that describes it, in amber: spec functions like tri, requires, ensures, invariants. {proof} And proof that connects the two, like this call to a lemma, in violet. {compile} When you compile, the spec and proof code is erased, {plain} and plain Rust goes to the normal compiler. {verify} When you verify, everything stays, and all of it heads for the solver. {cost} So ghost code costs NOTHING at runtime."
 },
 {
  "id": "F22",
  "ch": 5,
  "ti": "Lowering: one logical language",
  "vo": "{rustc} After rustc checks types and borrows, {vir} Verus lowers the code into its own I-R, V-I-R... a tree. {air} Then into A-I-R: a small language of havoc, assume, and assert. {smt} And finally into S-M-T lib, the language the solver reads. {caption} By the end, program and specs are written in ONE logical language, {ints} over mathematical integers, where u32 arithmetic carries explicit range facts. {loop} But there's still a loop in the middle of it."
 },
 {
  "id": "F23",
  "ch": 5,
  "ti": "Cutting the loop open",
  "vo": "Here's the trick. {ring} The loop is NEVER unrolled. {cut} Instead, it's cut open... into three obligations. {entry} One: the invariant holds on entry. {pres} Two: {dice} take ANY state at all. Assume the invariant and the loop condition, run the body once, and check the invariant again. {exit} Three: when the loop exits, the invariant hands you the postcondition. {small} Add an overflow check and a termination check, {caption} and ONE arbitrary iteration stands in for all four billion."
 },
 {
  "id": "F24",
  "ch": 5,
  "ti": "Modularity, and Z3",
  "vo": "Function calls get the same treatment. {caller} Here's a caller that uses sum-to... and it never looks inside. {collapse} The whole body shrinks down to its contract. {call} At the call, Verus CHECKS the requires, then assumes the ensures. Each function is checked alone, trusting only its neighbours' promises. {obligation} Then every obligation goes to Z-three, with the same negation trick as C-B-M-C. {unsat} If Z-three says \"unsat\", there's no counterexample, and the obligation is proven. {nobound} But this time it's integers and functions, not bits... so there's no bound."
 },
 {
  "id": "F25",
  "ch": 5,
  "ti": "When it fails: you join the loop · the trap",
  "vo": "Of course, sometimes a card stays red. {error} Nonlinear arithmetic, say, or a fact that needs induction. {loop} That's when YOU step in. Edit, verify in seconds, read the error, and edit again. {lemma} The fix is usually a hint, or a lemma written as a recursive proof function: induction, as ghost code. {insight} The solver does the bookkeeping... you supply the insight. {trap} And the trap? Delete the precondition, and Verus flags the overflow at s plus i... {every} for every n. No bound needed. {refuse} It doesn't find the bug at ninety-two thousand, six hundred and eighty-two. It refuses to believe your code is safe... until you say why."
 },
 {
  "id": "F26",
  "ch": 5,
  "ti": "Ownership helps · Meeting Point #2",
  "vo": "Rust helps here, too. {token} Safe Rust forbids aliased mutation, so Verus doesn't need a model of the heap. {perms} For low-level code, it uses ghost permissions, passed around like tokens. {freeze} So here's where Verus lands. {edges} Code becomes obligations, the specs sit at the edges, {alone} and each function is checked... on its own."
 },
 {
  "id": "F27",
  "ch": 6,
  "ti": "Meet Creusot: specs as attributes",
  "vo": "Meet Creusot. {card} It's in the same family as Verus, it comes from Inria, in France, and it's built on the Why-three platform. Its showcase is a SAT solver, written in Rust, and verified with Creusot. {code} But it takes a different road. Here's sum-to again, as plain Rust. {attrs} The specs are ordinary Rust attributes... requires, ensures, invariant... written in a logic language called Pearlite. {view} And this at-sign is the view operator. {morph} It lifts a u-thirty-two into an unbounded, mathematical integer, so specs can talk about real numbers, not machine words."
 },
 {
  "id": "F28",
  "ch": 6,
  "ti": "A different road to the solver",
  "vo": "{verus} Verus built its own road to the solver: H-I-R, then V-I-R, then AIR, then Z-three. {creusot} Creusot leaves Rust later... {mir} at M-I-R, after the borrow checker has done its job. {coma} It translates the program into Coma, a small language from the Why-three platform, {highway} and drives onto an existing highway... {fan} one that leads to MANY solvers."
 },
 {
  "id": "F29",
  "ch": 6,
  "ti": "Prophecies: predicting the future",
  "vo": "Now for Creusot's signature idea. {question} How do you reason about a MUTABLE borrow, in pure logic? Creusot... predicts the future. {pair} A borrow carries two values. {now} What s is now: here, ten. {prophecy} And what s WILL be when the borrow is given back: the prophecy, sealed until then. {run} The code runs. Star-s plus-equals i, and the current value becomes thirteen. {ends} When the borrow ends, the envelope opens... {resolved} and the prophecy is resolved: thirteen. Just as the spec promised. {pure} That turns mutating Rust code into a pure functional program, with no model of the heap at all."
 },
 {
  "id": "F30",
  "ch": 6,
  "ti": "A solver portfolio, and the stuck goal",
  "vo": "{split} Why-three generates the verification conditions, then splits them into many small goals. {solvers} It hands them to several solvers at once: Alt-Ergo, Z-three, and C-V-C-five. {green} Any ONE of them succeeding is enough. {saved} And the results are saved, so the proof can be replayed later. Sometimes, a second opinion is all you need. {stuck} But when every solver says \"unknown\"... {you} you step in. Add a lemma, open the goal in Why-three's I-D-E, or fall back to an interactive prover, like Rocq."
 },
 {
  "id": "F31",
  "ch": 6,
  "ti": "Verus vs. Creusot · Meeting Point #2b",
  "vo": "Side by side, then. {r1} Verus leaves Rust at H-I-R... Creusot, at M-I-R. {r2} Verus has its own intermediate languages; Creusot goes through Coma and Why-three. {r3} Verus talks to Z-three; Creusot, to a whole portfolio of solvers. {r4} For mutation, Verus leans on ownership and ghost permissions... Creusot, on prophecies. {shared} But underneath, they share everything that matters: modular, unbounded, contracts and invariants, and a human supplying the insight. {freeze} Code becomes a functional program... and the program becomes obligations."
 },
 {
  "id": "F32",
  "ch": 7,
  "ti": "Meet Lean: the roles flip",
  "vo": "{card} Meet Lean. It's a programming language and a theorem prover... in one. {origin} Leonardo de Moura started it at Microsoft Research in 2013, and today the Lean F-R-O develops it. {famous} It's home to Mathlib, a vast library of formalised mathematics, and more and more to software, like Amazon's Cedar. {flip} And here, the roles flip. {off} There's no solver searching on your behalf. {you} You write the proof... {kernel} and Lean only checks it. {every} But it checks EVERY single step."
 },
 {
  "id": "F33",
  "ch": 7,
  "ti": "Curry–Howard in forty seconds",
  "vo": "{arrow} Here's the idea that makes this work. In Lean, a function from A to B... {morph} and a proof that A implies B, are the same kind of thing. {prog} Sum-to is a program, and its type is \"Nat to Nat\". {stmt} Our claim is a statement, and a statement is ALSO a type. {proof} And a proof of the claim... is a value of that type. {wall} There's no wall between code and claims. {name} That's the Curry–Howard correspondence."
 },
 {
  "id": "F34",
  "ch": 7,
  "ti": "The code, and the trap goes quiet",
  "vo": "{code} Here's our function in Lean, defined case by case, and the theorem about it. {trap} But notice... the trap is gone. {vanish} Lean's natural numbers have no ceiling, so overflow simply doesn't exist in this model. {model} In Lean, you prove things about the model you wrote. {bridge} To verify real Rust, tools like Aeneas translate it into Lean functions, {result} where U-thirty-two addition can fail... {back} and overflow comes back as something to prove."
 },
 {
  "id": "F35",
  "ch": 7,
  "ti": "Elaboration: everything is an Expr",
  "vo": "{elab} Under the hood, Lean's elaborator turns that surface syntax into core terms, called expressions. {tree} Lambdas, applications, constants... {rec} and, for our recursion, the recursor for natural numbers. {stmt} The theorem statement is an expression too... {prop} and its type is Prop. {same} Program, property and proof: all the same kind of object."
 },
 {
  "id": "F36",
  "ch": 7,
  "ti": "Proving interactively: the goal panel",
  "vo": "Now we prove it. {goal} Lean shows us the goal: whatever is left to prove. {induction} Say \"induction on n\", {split} and the goal splits in two: the zero case, and the successor case... which comes with a hypothesis, I-H. {rfl} The zero case is true by computation. R-F-L closes it. {simp} For the other, unfold sum-to, and rewrite with I-H. {ring} What's left is pure algebra, and \"ring\" finishes it. {done} No goals. {caption} Each tactic is a move. Lean shows you the board... and you choose the move."
 },
 {
  "id": "F37",
  "ch": 7,
  "ti": "Tactics build a term; the kernel checks it",
  "vo": "{term} Behind the scenes, every tactic was building a proof term. {auto} Lean has powerful automation, too: {simp} simp, {omega} omega, {grind} grind... {bv} and B-V-decide, which bit-blasts to a SAT solver, just like C-B-M-C. {cert} But its answer comes with a certificate, and Lean re-checks it. {kernel} Whatever the tools do, the result is a term... and a small kernel checks it, node by node. {qed} You don't have to trust the tactics, the automation, or the solver. {tower} Only the kernel... and the model you wrote."
 },
 {
  "id": "F38",
  "ch": 7,
  "ti": "The invariant became a lemma · Meeting Point #3",
  "vo": "{verus} So where did the loop invariant go? {go} Write the loop as a tail-recursive function, called \"go\". {lemma} Then the invariant becomes a lemma: go of k and s... equals s, plus sum-to of k. {eq} The invariant became a lemma, and the induction became a recursion. {mp} And that's where Lean lands. {nest} The program sits inside the theorem... and the theorem, inside the proof. {caption} Code is already math. And proving... is type-checking."
 },
 {
  "id": "F39",
  "ch": 8,
  "ti": "Four freeze-frames, side by side",
  "vo": "Let's line up where each tool landed. {mc} Model checkers: code becomes constraints, and a solver hunts for a bug. {verus} Verus: code becomes obligations, checked one function at a time. {creusot} Creusot: code becomes a functional program... and THEN obligations. {lean} And Lean: code is already math, and a proof is a term you can type-check. {all} Step back, and the four pictures form one spectrum."
 },
 {
  "id": "F40",
  "ch": 8,
  "ti": "The representation table",
  "vo": "Here's the whole comparison, in one table. {prog} What the program becomes: bits for the model checkers, logical formulas for Verus and Creusot, and a term for Lean. {ann} What the annotations become: assertions, verification conditions... or types. {meet} How the two meet: one big formula, a set of obligations per function, or a term that has to fit its type. {loops} Loops get unrolled, cut open with invariants, or replaced by induction. {engine} The engine: a SAT solver, S-M-T solvers, or you, with a kernel checking your work. {human} Your job: a harness and bounds... specs and invariants... or the whole proof. {yes} And what a yes really means: no bug up to the bound, true for all inputs if you trust the solver, or checked by the kernel. {no} While a no hands you a trace, a failed obligation, or an open goal."
 },
 {
  "id": "F41",
  "ch": 8,
  "ti": "The trap scoreboard",
  "vo": "Same bug... four different stories. {cbmc} C-B-M-C verified everything up to a hundred, and the trap sat out beyond the horizon. {kani} Kani, in a smaller world, found it instantly: n equals twenty-three. {dv} Verus and Creusot refused to verify... until we stated the limit. {lean} And in Lean's model of the natural numbers, the trap doesn't exist at all... {aeneas} unless we translate the real Rust, with Aeneas. {caption} Each story is a fact about what that tool represents."
 },
 {
  "id": "F42",
  "ch": 8,
  "ti": "The dial, the blur, and when to reach for which",
  "vo": "Put them on a dial. {auto} On one end, automation: push a button, get an answer. {expr} On the other, expressiveness... and the strength of the guarantee, paid for with your effort. {blur} But the lines are blurring. {kani} Kani is gaining contracts. {lemmas} Verus and Creusot lemmas look more and more like Lean proofs. {leanauto} Lean is gaining serious automation. {aeneas} And Aeneas carries Rust into Lean. {when} So. {mc} To find bugs fast in tricky, bounded code, reach for a model checker. {dv} To prove a Rust library correct for all inputs, a deductive verifier. {pa} And for deep mathematical properties... a proof assistant."
 },
 {
  "id": "F43",
  "ch": 9,
  "ti": "Three doors, open",
  "vo": "We started with one tiny function, six passing tests... and four billion inputs nobody had checked. {doors} Three doors. Three answers. {d1} Search for a counterexample. {d2} Discharge obligations. {d3} Construct a proof. {line} Three ways to trust code... and now you know what's behind each door."
 }
];
