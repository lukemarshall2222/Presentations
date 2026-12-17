// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Forward and Back";
export const SLUG = "forward-and-back";
export const CHAPTERS = ["Cold open","The idea, on the smallest example","Returning a borrow: forward and back","Recursion and data structures","A semantics with no memory","The rules are a borrow checker","Calls without looking inside","From bags to code","Building it, and since then","What it bought them","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Rust, 2006",
  "vo": "In two thousand and six, the software in Graydon Hoar's lift crashed once too often. After walking up twenty-one flights of stairs, he started designing a new language. {s1} That language became Rust, and it had two goals. It would be a systems language, with references, pointers, and memory you manage yourself. And it would be safe: the compiler would rule out errors like use after free. {s2} Rust delivers on that. But for a lot of software, memory safety isn't enough. A program can be perfectly safe, and still compute the wrong answer. To know that it's right, you need a proof."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Most of the proof is about memory",
  "vo": "Here's the trouble with proving things about low-level code. Take a function that adds one through a pointer. {s1} A verification tool for C has to establish a pile of facts before it reaches the interesting one: the pointer is valid, it doesn't overlap anything else, and nothing else in memory changed. Only then: the addition doesn't overflow. Most of the proof is about memory. {s2} In Rust, the borrow checker has already ruled those problems out, because a mutable reference is unique. {s3} But Rust brings a difficulty of its own. When a borrow ends, whatever was written through it has to flow back to the owner. Other tools handle that with special devices, like prophecy variables. A 2022 paper by Son Ho and Jonathan Protzenko takes a different route."
 },
 {
  "id": "F03",
  "ch": 0,
  "ti": "Title: Forward and Back",
  "vo": "The tool is called Aeneas, and the paper's central claim is easy to say. {s1} In safe Rust, references don't change what a program means. They make it faster, and they control how memory is laid out, but a program that uses them is really a pure function in disguise. Aeneas translates it into that pure function, and you prove things about that, with no memory model at all. {s2} We'll see the idea on three small examples first. Then the semantics that makes it precise, where memory has no addresses. Then how function calls become bags of borrows. And finally, what it bought the authors on a real data structure."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "References become values",
  "vo": "Here's the smallest example. ref incr takes a mutable reference to an i-thirty-two, and adds one to what it points to. test incr makes a variable y, lends it to ref incr, and asserts that y is now one. {s1} Aeneas turns ref incr into a function that takes x as a plain value, and returns x plus one. {s2} The mutable reference is gone. Nobody else can see x while ref incr has it, so tracking the value is enough. {s3} One thing does remain: the addition is checked. If it overflows, the result is Fail, just as Rust would panic. That's a second property you might want to prove."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "The test, translated, and run",
  "vo": "And here's the test. The call becomes an ordinary function call: zero goes in, and the result comes back out as the new y. {s1} The borrow, and its end, leave no trace at all. The reference really was an implementation detail. {s2} And because the output is a real program, you can run it. The F-star prover checks this test just by evaluating it, with no solver involved. Aeneas produces an executable translation, not a logical encoding."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "A function that returns a borrow",
  "vo": "Things get interesting when a function returns a borrow. choose takes a flag and two mutable references, and returns one of them. Both references, and the result, live in the same region, tick a. The test lends x and y to choose, gets z back, and adds one through z. Then it checks that x is one, and y is still zero. {s1} The obvious translation is just: if b then x else y. But that loses something. After the update through z, what are x and y now? The pure version has no way to say. {s2} And remember, the translation goes one function at a time. At the call site, all the caller knows about choose is its type."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Two moments: forward and back",
  "vo": "So Aeneas looks at what the type says. {s1} When choose is called, ownership of x and y moves into region tick a, and z comes out. That's the forward direction. {s2} For a while, the caller uses z, and x and y are locked away. {s3} Then region tick a ends. z goes back, and x and y return to their owner, possibly changed. That's the backward direction. {s4} Both of these moments compute something. So Aeneas makes each one a function: a forward function for the call, and a backward function for the end of the region."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "choose_fwd and choose_back",
  "vo": "Here they are. choose forward is the obvious part: if b, return x, else return y. {s1} choose back takes the same arguments, plus ret, the final value of the borrowed result. If b was true, ret goes back to x, and y comes back unchanged. Otherwise it's the other way round. To write it, you just reverse the direction of the assignments. {s2} In the translated test, the call becomes choose forward, and the update is a checked addition. Then, exactly where region tick a ends, comes a call to choose back, which hands back the new x and y. And now the asserts can be checked."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Pause: choose_back true 0 0 1",
  "vo": "Try this one. What does choose back give, with b true, x and y both zero, and ret equal to one? <gap 4> {s1} It returns one and zero. b is true, so ret goes back to x, and y keeps its zero. That's exactly what the Rust test asserts: x is one, and y is zero."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "A lens, with more than one target",
  "vo": "If you've met lenses, this will feel familiar. The forward function is a get: it focuses on one part of the data. {s1} The backward function is a put: it writes a new value back. The twist is that a Rust borrow can point into one of several places, so the put may have to update several inputs. {s2} And the shape of each backward function follows from the function's signature. So the translation is modular: there's no inlining, and no analysis of the whole program."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "A list, and a borrow into it",
  "vo": "Now recursion and data structures. Here's a linked list, where each Cons cell holds a value and a box pointing to the rest. list-nth-mut walks down the list and returns a mutable reference to the element at index i, or panics if the list is too short. {s1} The test builds the list one, two, three, takes a reference to element two, the third one, and adds one through it. {s2} Then it checks that the list now sums to seven. Box, by the way, is a uniquely owned pointer to the heap. In the translation, it disappears just like the references do."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "list_nth_mut_back rebuilds the list",
  "vo": "Here's the backward function Aeneas generates. It follows the same path through the list as the forward one. {s1} When the index reaches zero, it puts ret in place of the old element, and keeps the tail. {s2} Otherwise it calls itself on the tail, with the index minus one, and then puts its own cell back on the front. So every level of the recursion rebuilds its own Cons cell on the way out. {s3} The caller uses the pair like a lens: get the element with the forward function, add one, and put it back with the backward function."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "Pause: list_nth_mut_back [1; 2; 3] 2 4",
  "vo": "Your turn. Take the list one, two, three. What does list-nth-mut-back give for index two, with ret equal to four? <gap 4> {s1} One, two, four. The first two levels keep their cells, one and two, and the last level puts four in place of three. And one plus two plus four is seven: the assert in the Rust test."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "LLBC: a small language close to MIR",
  "vo": "To make this precise, the paper defines a small language, the Low-Level Borrow Calculus, or L-L-B-C. It's close to M-I-R, the internal form the Rust compiler uses after desugaring. Every use of a variable is explicit: a move, a copy, or a borrow. {s1} And everything you read or write is a place: a base variable, plus a path of fields and dereferences. {s2} Unlike M-I-R, though, it keeps structured control flow, if and match, so the translation can follow the shape of the source. {s3} Then comes the key choice. The semantics has no memory addresses at all. An environment maps each variable to a value, and that's it."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "A mutable borrow takes the value with it",
  "vo": "Here's how a mutable borrow looks. After let x equal zero, x maps to zero. {s1} Now px borrows x mutably. The zero moves into px, wrapped in a borrow with a fresh name, loan L. And x is left holding just a marker: loaned out, under L. {s2} Borrow px in turn, and the zero moves again. ppx now holds a borrow of a borrow of zero, and px is loaned out too. {s3} So the value always sits with whoever currently owns it, and you can read it right there, without chasing pointers. That's what makes the translation simple."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "Shared borrows leave the value in place",
  "vo": "Shared borrows work the other way round. Many of them can exist at once, and they only allow reading. So here, the value stays with x. {s1} px1 holds a shared borrow, L, and x records that L is one of its loans. {s2} A second shared borrow adds L-prime to the set. To read through px2, you look up who holds that loan, and read the value there. {s3} Because Rust allows no cycles, this ownership graph is always a tree. That's also why Aeneas leaves unsafe code out: unrestricted aliasing could make cycles, and this representation can't express them. For unsafe code, tools like RustBelt are the complement."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "What the rules forbid",
  "vo": "The rules of the semantics say what you may do with these values, and together they act as a borrow checker. Say x is loaned out to px. {s1} You can't borrow x mutably again: it's already loaned. {s2} You can't move x away while the loan is outstanding. {s3} And you can't overwrite x, because a value that's loaned out can't be replaced. {s4} Each rule just looks at the values in the environment. There are no lifetimes in sight."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "Ending a borrow, lazily",
  "vo": "And how does a borrow end? Not at a fixed point in the code. The semantics ends a borrow lazily, only when someone needs the value back. {s1} Here, the assert wants to read x, but x is loaned out. {s2} So the environment is reorganised: the zero goes back into x, and px becomes unusable, marked with a bottom symbol. {s3} Two more details make real Rust fit. When you overwrite a reference, the old borrow is kept as a ghost value, so no ownership information is lost. And the compiler's two-phase borrows become reserved borrows, which turn into ordinary mutable borrows once the other borrows have ended."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "Unknown values, refined by match",
  "vo": "Now, function calls. The translation works one function at a time, so inside a function, the parameters are unknown. They become symbolic values, written sigma: we know their type, but not their value. {s1} A match refines them. In the None branch, sigma is None. In the Some branch, sigma becomes Some of a fresh unknown, sigma-prime. {s2} That refinement matters for soundness. Once you're in the Some branch and you borrow the inside, nobody can switch the outside to None while that borrow lives."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "A call is a bag of borrows",
  "vo": "At a call, the caller can't look inside choose. It only has the type, which says: two borrows go in, one comes out, all in one region, rho. So Aeneas makes a region abstraction: a bag. {s1} The bag takes ownership of the two borrows, of x and of y. And pz gets a borrow of a fresh unknown, sigma, which the bag has loaned out. A bag holds what the call consumed, and what it produced. {s2} Adding one through pz just turns sigma into sigma-prime. The bag doesn't care."
 },
 {
  "id": "F21",
  "ch": 6,
  "ti": "Opening the bag",
  "vo": "Now the assert needs x. First, pz is given up: its value, sigma-prime, goes back into the bag. {s1} With nothing left on loan, the bag itself can end. It hands back the borrows of x and y, but with fresh unknowns, sigma-x and sigma-y. From the outside, we can't tell which one choose changed, so both might have. {s2} Then the borrow of x ends, and x holds sigma-x. {s3} And what is sigma-x? Exactly what the backward function computes. {s4} That's the whole connection: opening a bag in the semantics is a call to a backward function in the code."
 },
 {
  "id": "F22",
  "ch": 6,
  "ti": "One bag per region",
  "vo": "When a function's type has several regions, there's one bag per region. swap takes a pair of borrows, in regions alpha and beta, and returns them the other way round. Aeneas splits the argument and the result by region, so each bag holds only its own part. {s1} If you know separation logic, a bag is a magic wand: the call gives you a result plus a wand, and giving the result back gets you back what you lent. {s2} In 2022, this symbolic semantics had limits: no loops, though recursion was fine; no borrows nested inside function signatures; and no borrows stored inside type definitions."
 },
 {
  "id": "F23",
  "ch": 7,
  "ti": "Writing code while walking forward",
  "vo": "Now the translation itself. Aeneas walks through the function once, running the symbolic semantics, and writing code as it goes. {s1} A call creates a bag, and writes a call to the forward function, binding its result. {s2} Plain operations, like the addition, become checked operations. {s3} And whenever a bag is opened, it writes a call to the backward function, passing the original arguments, and the values being given back. Bags are opened lazily, only when something needs the values they hold."
 },
 {
  "id": "F24",
  "ch": 7,
  "ti": "Types, matches, and the callee's side",
  "vo": "The types barely change. A mutable borrow of T becomes T. A shared borrow of T becomes T. And a box of T becomes T. {s1} A match on a value whose constructor is already known produces no match at all. On an unknown, it produces a real match, with the fresh names as pattern variables. {s2} And the backward functions? Aeneas makes them the same way, by running each function's own body, with ret coming back in from the caller's side. For choose, ret lands where x's borrow was, y comes back unchanged, and the bag closes holding ret and y. {s3} One limitation in 2022: the code after an if or a match was copied into each branch. The authors call merging the branches back together a well-understood problem, to be solved later."
 },
 {
  "id": "F25",
  "ch": 8,
  "ti": "Charon and Aeneas",
  "vo": "The implementation has two parts. Charon is a plugin for the Rust compiler. It turns the compiler's M-I-R into L-L-B-C, sorting the definitions and grouping mutually recursive ones, and writes the result to a file. It's meant to be reused by other tools too. {s1} Aeneas, written in O-Caml, reads that file. It has one interpreter, with two modes. The concrete mode runs a closed program to its value. The symbolic mode produces the translation, and along the way, it acts as a borrow checker of its own. {s2} The tool is trusted, not proven correct. But after every single rule, it checks a long list of invariants: the environment is well typed, the borrows are consistent, and so on."
 },
 {
  "id": "F26",
  "ch": 8,
  "ti": "No annotations in the Rust",
  "vo": "Aeneas asks for no annotations in the Rust code. Instead, three mechanisms connect the generated code to your own proofs. {s1} For recursive functions, the output refers to a termination lemma, which you prove in a separate file that you maintain. {s2} Modules can be marked opaque. Their functions are then only declared, and you write lemmas about how they behave. External dependencies are handled the same way. {s3} And for input and output, the generated code can run in a monad that combines the outside world with failure."
 },
 {
  "id": "F27",
  "ch": 8,
  "ti": "Since then",
  "vo": "That's Aeneas as it was in 2022. Several of those limits have since been lifted. {s1} The main backend today is Lean, not F-star. {s2} Loops are supported: each one becomes an auxiliary loop function. {s3} Traits are supported too, and become type classes. {s4} And the forward and backward functions now come out as one function, which returns the value together with a backward closure. It's still the same lens: a get, and a set."
 },
 {
  "id": "F28",
  "ch": 9,
  "ti": "A verified hash table",
  "vo": "Now the payoff. The main case study is a hash table: resizing, with insert, get, get-mut and remove, where each bucket is a linked list. It's two hundred and one lines of Rust, and they proved that it behaves like a map. {s1} Here's what the insert lemma says. Insert fails only if the key is new, and the table already holds the maximum number of entries. {s2} Otherwise, the invariant still holds, the key maps to the value, and every other key is unchanged. {s3} And the size goes up by one, exactly when the key was new. Most of the work was about resizing and overflow, not memory."
 },
 {
  "id": "F29",
  "ch": 9,
  "ti": "Four person-days",
  "vo": "The proofs took four person-days. To the authors' knowledge, it was the first verified hash table in Rust, so there's no direct comparison. Instead, they asked other experts. {s1} Students can verify a hash table in V-S-T, for C, in about three days, but that table doesn't resize. {s2} One verified with C-F-M-L took about a week, and that code was in O-Caml, a higher-level language. {s3} And a map built on an association list, in Low-star, took several weeks. These are estimates, not a controlled study. But the gap is large."
 },
 {
  "id": "F30",
  "ch": 9,
  "ti": "Proofs from the outside; a borrow checker ahead of its time",
  "vo": "Part of the gain is the style of proof. Because the output is a pure program, you prove lemmas about existing functions, from the outside. You don't thread assertions and ghost code through the program. The proof can even split cases the code doesn't, like whether a key was already present. {s1} And the semantics turned out more general than the compiler. This function returns the whole list in one branch, after borrowing into it. The borrow checker rejects it. Polonius, a rewrite of the borrow checker that was in progress, accepts it. And so does Aeneas, with no special effort."
 },
 {
  "id": "F31",
  "ch": 9,
  "ti": "Where Aeneas sat",
  "vo": "Here's where Aeneas sat among the other tools for safe Rust. Electrolysis, its closest relative, also translated Rust into pure code for Lean, but it could return borrows only in very restricted cases. Kreu-zo and Prusti handled loops and traits, but worked with annotations inside the code, and produced no executable program. {s1} Aeneas's stance: safe Rust only, proofs from the outside, and an executable translation. Its two gaps in 2022, loops and traits, were engineering, and they've since been filled. {s2} For unsafe code, it points to RustBelt, as a complement rather than a rival."
 },
 {
  "id": "F32",
  "ch": 10,
  "ti": "Forward when you borrow, back when you're done",
  "vo": "So here's the idea in four steps. In safe Rust, references don't change what a program means. {s1} So track ownership with values and loans, not addresses. {s2} At a call, put what the callee borrowed into a bag, one per region. {s3} And translate: the call is a forward function, and opening the bag, when the borrow ends, is a backward function. {s4} What's left is a pure program that you can run, and prove things about, with no memory in sight. Forward when you borrow. Back when you're done."
 }
];
