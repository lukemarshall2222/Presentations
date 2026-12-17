// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Read, Spec, Step";
export const SLUG = "read-spec-step";
export const CHAPTERS = ["Cold open","Values, not references","Handing back a borrow","Result: checked execution","Reading the generated files","Loops become functions","Writing a spec","Specs for backward functions","Proving a loop","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Code you didn't write",
  "vo": "Here's some Lean code. You didn't write it. A tool wrote it for you, from a Rust program. {s1} And it's full of strange shapes. A result type with a function inside it. Something called back. Cont and done. A definition that ends in partial fixpoint. {s2} Now you have to prove things about it. So there are two questions. What does all of this mean? And how do you prove anything about it?"
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Rust in, Lean out",
  "vo": "Quickly, where the code comes from. You start with Rust. Charon, a Rust compiler plugin, turns it into L-L-B-C, an intermediate form. Then Aeneas turns that into pure functional code, usually Lean. {s1} Three things make the output usable. It's ownership-driven: Rust's rules let references become plain values, so there's no heap model. It's modular: each function is translated on its own. And it's sound: panics and overflow are modelled, not ignored. {s2} Aeneas can also target F-star, Coq and HOL four, but Lean is the most mature backend, and it's the one we'll read."
 },
 {
  "id": "F03",
  "ch": 0,
  "ti": "Title: Read, Spec, Step",
  "vo": "So this video has three parts. {s1} First, reading. The translation follows four rules, and once you know them, the strange shapes become obvious. Second, specs: how to state what a function does, in a form the tools can use. And third, step: the proof pattern that turns a spec into a finished proof, for loops too."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "A reference becomes a value",
  "vo": "Rule one: references become values. Here's incr. It takes a mutable reference to a u-thirty-two, and adds one to what it points to. {s1} Aeneas turns it into a Lean function that takes x as a plain U-thirty-two, and returns x plus one. {s2} There's no reference left. The type changed from a mutable reference to a value, and the result is the new value of x. {s3} A caller that lent x to incr just takes the result as its new x. The borrow, and its end, leave no trace."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Why it's allowed, and what comes back",
  "vo": "Why is that allowed? Because in safe Rust, while a function holds a mutable reference, nobody else can see the value. Two mutable references to the same thing are rejected by the compiler. So following the value is enough. {s1} Now a function that does two things. read then incr returns the old value of x, and also adds one to x. {s2} Its translation returns a pair: the result, and the new x. {s3} That's the general rule. Whatever a function returns, the final value of each mutable argument comes back out too, so the caller can carry on with it."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Three erasures",
  "vo": "So here's the first rule as a table. A mutable reference to a T becomes a T, and comes back out at the end. {s1} A shared reference becomes a T as well. Nobody can change it, so it can simply be copied. {s2} And a Box, a pointer to the heap, becomes just the T inside it. The indirection is erased. {s3} No pointers and no heap. Only values."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "A function that returns a borrow",
  "vo": "Rule two is the interesting one. What happens when a function returns a mutable reference? choose takes a flag and two mutable references, x and y, and hands back one of them. {s1} Both go in, and one comes out, called z here. All three live in the same region, tick a. {s2} The caller can now write through z. But when tick a ends, that write has to land in x or in y. The pure translation has to say which, and with what value."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Reading the type",
  "vo": "Here's the Lean signature Aeneas gives choose. The references are gone, so x and y are plain values of type T. The interesting part is the result type, so let's read it piece by piece. {s1} The outer Result means the call may fail. {s2} If it succeeds, it gives a pair. The first part is a T: the value you chose. That's what the caller reads and updates. {s3} The second part is a function from T, to a pair of T's. It's called the backward function. You give it the final value that was written through the borrow, and it gives you back the new x and the new y. {s4} So a returned borrow becomes two things: a value, and a way to put it back."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Get and put",
  "vo": "Now the body. Both branches return the same shape: a value, and a little function. {s1} If b is true, you get x. And the function takes a new value z, and returns z in x's place, with y unchanged. {s2} If b is false, it's the other way round. You get y, and z goes back into y's place. {s3} If you know lenses from functional programming, this is one. The forward part is a get: it reads a view of the data. The backward part is a put: it writes a changed view back. The only twist is that which slot it focuses on is decided at run time."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "The caller",
  "vo": "Here's the caller's side, the way Aeneas translates the Rust test for choose. {s1} The call to choose gives two things: z, and a function, choose back. {s2} Then the test adds one to z, and checks that the result is one. {s3} Next is the line where the borrow ends. In Rust you wouldn't see anything here. In Lean, it's a call to choose back with the final value, and out come the new x and the new y. {s4} Then the asserts: x is one, and y is still zero. The borrow has disappeared from the code, but its effect is spelled out exactly."
 },
 {
  "id": "F11",
  "ch": 2,
  "ti": "Pause: choose false",
  "vo": "Your turn. Call choose with false, three and seven. What value do you get, and what does back of ten give? <gap 4> {s1} With b false, you're borrowing y. So the value is seven. And back of ten puts ten into y's slot, leaving x alone. That's the pair three, ten."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Three outcomes",
  "vo": "Rule three: execution is checked. Every function Aeneas produces returns a Result, and a Result has three possible outcomes. Ok, with a value. Fail, with an error. Or div, for divergence. {s1} Failure covers everything Rust would panic on: integer overflow, an index out of bounds, division by zero, a failed assertion, an explicit panic. {s2} Div means the computation never finishes, like a loop that runs forever. {s3} So nothing goes wrong silently. Every possible failure is right there in the type."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "do, and the arrow that can stop",
  "vo": "Code that can fail is sequenced with Lean's do notation. Here, sum three adds three numbers. {s1} Each left arrow is a bind. It runs the call on its right, and if that succeeded, it names the value and carries on. {s2} If it failed, everything after it is skipped, and the whole function fails with that error. Add four billion and half a billion as U-thirty-twos, and the first addition overflows. The second line never runs."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "massert, and the job of a spec",
  "vo": "Rust's assert becomes em-assert. It's a check in the same Result: if the condition is false, the function fails, with an assertion failure. {s1} So here's the job of a specification. It has to show that, for the inputs you allow, the fail exit and the div exit are never taken. And it has to say what comes out of the ok exit. {s2} The inputs you allow are your preconditions. They're what rules out the bad exits."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Six files",
  "vo": "Now the files. Aeneas writes the type definitions to Types dot lean, where Rust structs and enums become inductive types, and the function bodies to Funs dot lean. Both are rewritten every time you run it. {s1} Some things it can't translate, like opaque types or functions from Rust's standard library. For those it writes two templates, as starting points. {s2} You copy them into Types External and Funs External, and write your models there. Those two are yours: Aeneas never overwrites them. Types imports the external types, and Funs imports both. {s3} This layout, with types, functions and templates in separate files, is what the split files option gives you. It's handy for large crates."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "Numbers with a ceiling",
  "vo": "Rust's integer types become bounded scalar types with capital letters: i eight to i one-twenty-eight, u eight to u one-twenty-eight, and isize and usize. {s1} A literal carries its type after a hash sign. One hash i thirty-two is the number one, as an i thirty-two. {s2} Every scalar has a dot val field, which gives you the plain mathematical number inside. That's what specs talk about: dot val is an ordinary natural number or integer, with no wrap-around. The bound is in the type. For U-thirty-two the maximum is four billion, two hundred ninety-four million and change. {s3} And arithmetic on these types returns a Result, because it can overflow."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "Collections, and the rest",
  "vo": "Collections next. A fixed-size Rust array becomes an Array with its length in the type. A Vec becomes a vector type that the generated code writes with its full path, alloc dot vec dot Vec. A Box disappears. {s1} Pattern matching stays pattern matching, and recursive functions stay recursive. Traits become Lean type classes. And panic becomes fail. {s2} One more reading tip. Each generated file opens a few namespaces at the top, which is why you'll see ok, fail, cont and done written bare."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "A loop becomes a function",
  "vo": "Rule four: loops. Here's clear. It walks through a vector of u-thirty-twos, setting each element to zero. {s1} Lean has no while loops, so Aeneas lifts the loop into its own function. It's named after the parent with underscore loop on the end, so here it's clear loop. Its arguments are whatever the loop works on: the vector, and the index i. {s2} The parent function becomes one line: call clear loop, starting at i equals zero."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "Shape A: it calls itself",
  "vo": "There are two shapes a loop can take. In the first, the loop function calls itself. If i is less than the length, it indexes into the vector, bumps i, writes the zero, and goes round again. {s1} Look at the indexing. Mutable indexing in Rust returns a mutable reference, so here it returns a value and a backward function: index mut back. Calling it with zero puts zero into that slot. It's rule two again. {s2} Then the function calls itself with the new vector and i plus one. When i reaches the length, it returns the vector. {s3} And the last line says partial fixpoint. That's how Lean accepts a recursive definition without a termination proof. Lean doesn't check that this loop ends. That job comes later, in the proof."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "Shape B: a body and a combinator",
  "vo": "In the second shape, the same loop is split differently. The body is its own function, which does one round and then says what happens next. {s1} Cont, with the new vector and index, means go round again. {s2} Done, with the vector, means stop, and this is the result. {s3} The loop function itself just hands the body to a combinator called loop, with the starting state. Loop keeps running the body until it says done. Same loop, same middle, but the recursion lives inside the library."
 },
 {
  "id": "F21",
  "ch": 5,
  "ti": "Which shape, and one rule",
  "vo": "Which shape do you get? Two options decide. Loops to rec always gives the first shape, a function that calls itself. Loops no rec never does, so you get the combinator. With neither, Aeneas decides loop by loop. {s1} Either way, the advice is the same. Prove a separate theorem about each loop function. Then the parent's proof just uses it, the same way it would use any other function's spec."
 },
 {
  "id": "F22",
  "ch": 6,
  "ti": "The spec notation",
  "vo": "So, specs. A spec is a theorem about one function, written with these double braces. f of its arguments, then x, an arrow, and a property of x. Read it as: f succeeds, and the value x it returns has that property. {s1} Succeeds means it's a total-correctness statement. No fail and no div. {s2} Here's the shape of the addition spec from the library. If x plus y, as plain numbers, is at most the maximum, then the addition succeeds, and the result's value is the sum. The hypothesis is what rules out the overflow exit."
 },
 {
  "id": "F23",
  "ch": 6,
  "ti": "Naming the way back, and @[step]",
  "vo": "When a function returns a backward function, the braces can name both. x is the value you get, and back is the function that puts a new value back. The spec can then say what each one does. {s1} You mark a spec with the step attribute. That files it in a database. {s2} Later, when you prove something about a function that calls f, the step tactic looks f up and uses this spec, instead of going back into f's body. Prove a spec once, and every caller gets it for free. That's what makes the proofs compositional: you build them bottom-up."
 },
 {
  "id": "F24",
  "ch": 6,
  "ti": "The tactic kit",
  "vo": "Here's the toolkit. Unfold opens a definition, so you can see its body. Step handles the next call in a do block, using that call's registered spec. Step star does that repeatedly. {s1} Then the closers. Scalar tac solves arithmetic about bounded integers: bounds, overflow, indices. Simp and simp all simplify. And ay-grind combines arithmetic with reasoning about equalities. {s2} If you read older proofs, you'll see progress and progress star. Those are the old names for step and step star."
 },
 {
  "id": "F25",
  "ch": 7,
  "ti": "A spec for a get and a put",
  "vo": "Here's a spec for a function that returns a mutable reference: list nth mut one, which finds the i-th element of a linked list and lends it out. {s1} The precondition says i is a valid index. {s2} The first half of the postcondition is the get: x, the value handed out, is the i-th element of the list. {s3} The second half is the put. For any new value x prime, back of x prime is the original list, with position i replaced by x prime. That's the complete behaviour of a mutable borrow into a list, stated in plain list terms."
 },
 {
  "id": "F26",
  "ch": 7,
  "ti": "Pause: what does back give?",
  "vo": "Quick check. The list is a, b, c, and i is one. You get x and back. What is back of z? <gap 4> {s1} It's a, z, c. Position one, which held b, is replaced by z, and nothing else changes. And by the first half of the spec, x was b."
 },
 {
  "id": "F27",
  "ch": 7,
  "ti": "The proof pattern",
  "vo": "Most Aeneas proofs follow one pattern. First, unfold the function, so the goal is about its body. {s1} Then step. Each step takes the next call in the do block, finds that callee's spec, and replaces the call with what the spec promises about its result. The block gets shorter, one line at a time. {s2} Each spec has preconditions, like an index being in range, or a sum not overflowing. Those become side goals, and scalar tack or ay-grind usually closes them. {s3} When the block is gone, what's left is the postcondition, and the simp all tactic, or a short argument, finishes it. {s4} For a recursive function, do induction on whatever decreases, and run the same pattern in each case."
 },
 {
  "id": "F28",
  "ch": 8,
  "ti": "The loop invariant",
  "vo": "Now let's prove a loop. Picture clear loop part-way through: the cursor i says where it has got to. {s1} Here's the spec. It takes any i up to the length, which is the precondition, and says what the call returns. {s2} The result has the same length. {s3} Every element before i is exactly what it was. The call starting at i doesn't touch those. {s4} And every element from i to the end is zero in the result. Notice how this is built. It says what the loop does from any starting point, not just from zero. That's what lets the proof call it for the rest of the loop."
 },
 {
  "id": "F29",
  "ch": 8,
  "ti": "Proving shape A",
  "vo": "Here's the outline of the proof for the recursive shape. {s1} Unfold clear loop, simplify, and split on the if: either i is still inside the vector, or it has reached the end. {s2} In the first case, the body indexes, writes the zero, and calls clear loop again at i plus one. Step handles each call, and for that last one it uses the very theorem we're proving. That's fine, as long as the recursion is well-founded. {s3} In the second case, the vector comes back unchanged, and scalar tack closes what's left. {s4} And here's the part that makes the recursion well-founded. Termination by says what decreases: the length minus i. Decreasing by, with scalar decrease tack, proves that it really does go down on every call. This is where the loop is finally shown to terminate, because partial fixpoint never checked it."
 },
 {
  "id": "F30",
  "ch": 8,
  "ti": "Proving shape B",
  "vo": "For the combinator shape, the library gives you a ready-made theorem: loop spec decrease nat. {s1} You supply three things. A measure, a natural number that should go down, like the length minus i. An invariant, which holds at the start of each round. And a postcondition, what you want at the end. {s2} Then you prove one fact, about a single round of the body. If the body says done, the postcondition holds. If it says cont, the invariant holds again, and the measure is smaller. {s3} Show the invariant holds at the start, and the theorem gives you the whole loop. If a natural number isn't the right measure, the more general loop spec takes any well-founded one."
 },
 {
  "id": "F31",
  "ch": 8,
  "ti": "The parent, in one step",
  "vo": "Finally, the parent. clear's spec says every element of the result is zero, and the length is unchanged. {s1} Its body is a single call to clear loop at zero. At i equals zero, the loop spec's precondition is trivial. The part about elements before i says nothing, and the part about elements from i on covers the whole vector. {s2} So the proof is: unfold, one step, and simplify. Once the loop has its own theorem, the function that contains it costs almost nothing."
 },
 {
  "id": "F32",
  "ch": 9,
  "ti": "Four rules",
  "vo": "So here are the four rules for reading it. One: every mutable reference becomes a value, and its new value comes back out. {s1} Two: a returned borrow becomes a value, and a backward function that puts the new value back. A get and a put. {s2} Three: every function returns a Result. Your preconditions rule out the fail and div exits. {s3} And four: give every function a spec, loops included, mark it with step, and the specs compose, so proofs are built bottom-up. {s4} Read the shape. Write the spec. Step through it."
 },
 {
  "id": "F33",
  "ch": 9,
  "ti": "Where the code comes from, and the last word",
  "vo": "To get code like this for your own crate, run Charon with the Aeneas preset, then Aeneas with the Lean backend, and work in a Lean project that depends on the Aeneas library. {s1} And here's the page we started with. The function inside the result is a way to put a borrow back. Cont and done are a loop deciding whether to go round again. Partial fixpoint means termination is left to your proof. {s2} It's not alien code anymore. It's your Rust program, with every effect written down."
 }
];
