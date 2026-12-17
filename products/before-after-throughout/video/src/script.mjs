// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Before, After, Throughout";
export const SLUG = "before-after-throughout";
export const CHAPTERS = ["Cold open","Ground rules","Before and after","Throughout","for loops","Stable Rust","Variants","proof_assert!","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Obviously it returns n",
  "vo": "Here's a small Rust function. It starts a total at zero, adds one until the total reaches n, and returns it. Obviously, it returns n. {s1} But a prover never runs this loop. It reasons from the code and from what you've written down, and nothing here says how total relates to n while the loop is running. {s2} So you write those facts down: what holds before a function, what holds after it, what holds all the way through a loop, and what shrinks each time round."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: Before, After, Throughout",
  "vo": "Before, after, throughout. {s1} Five pieces: requires, for what holds before. Ensures, for what holds after. Invariant, for what holds throughout a loop. Variant, for what shrinks. And proof assert, for stepping stones in between. But first, one ground rule that applies to all of them."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Two builds",
  "vo": "Every one of these is written as a Rust attribute or macro, and what happens to it depends on who compiles your code. {s1} In an ordinary cargo build, they erase themselves. Requires and ensures vanish. A proof assert becomes an empty block. A logic function disappears completely. Your program runs exactly as if they had never been written. {s2} Only cargo creu-zoh keeps them, and turns each one into something to prove."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "cfg(creusot) and the prelude",
  "vo": "If you need code that exists only for verification, mark it with C-F-G creu-zoh. cargo creu-zoh sets that flag, so the item is compiled there, and an ordinary build skips it. {s1} One more rule: your crate has to actually use creu-zoh S-T-D, usually with this prelude import. Forget it, and cargo creu-zoh stops with an error: the creu-zoh S-T-D crate is not loaded. The note underneath tells you to add exactly this line."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "A function that can panic",
  "vo": "Now the contract. Here's head, which returns the first element of a slice. {s1} Indexing has a contract of its own: the index must be in bounds. So Creu-zoh has to show that zero is less than the slice's length, and nothing here says so. Given an empty slice, this would panic. {s2} The fix is a precondition. Requires, v at dot len, at least one. Inside head, that can now be assumed, and the bounds check goes through."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "The view, again",
  "vo": "The at sign is the view operator. It turns the slice, a Rust reference, into a mathematical sequence of i-thirty-twos. Contracts are written in a logic, and in that logic you can't call the slice's own len method, which is ordinary program code. {s1} On the sequence, length and indexing are logical operations, so a contract can use them freely."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "After: ensures",
  "vo": "A postcondition says what holds when the function returns. Here: ensures, v at index zero equals result. {s1} Result is the name for the value being returned. Both sides are ordinary i-thirty-twos, so the comparison needs no view of its own."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Only the contract crosses",
  "vo": "Together, the precondition and the postcondition are the function's contract, its logical signature. And here's the important part: when Creu-zoh checks a caller, it doesn't look inside head at all. {s1} At the call, the caller has to prove the precondition: that w has at least one element. {s2} After the call, it gets to assume the postcondition: x is w's first element. Change head's body however you like, and as long as it still meets its contract, every caller's proof still holds."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Pause: delete the requires",
  "vo": "Quick question. Delete the requires line from head. Which check fails, and where? <gap 4> {s1} The bounds check on v at zero, inside head itself. Nothing says the slice has an element any more. The callers are fine: with no precondition, they have nothing to prove. The failure shows up exactly where the risk is."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Naming the result",
  "vo": "Result is only the default name. You can bind your own, with closure notation: a bar, a name, another bar, then the condition. {s1} The binder can even be a pattern. A-pair returns a pair, and its postcondition takes it apart into F-S-T and S-N-D, and says the first is at most the second."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "What survives a loop",
  "vo": "Back to loop add. After a loop, Creu-zoh knows surprisingly little. It knows that variables the loop never changes keep their values, so n is the same. And it knows the loop's condition is now false, so total is at least n. {s1} That isn't enough to show the result equals n. As far as the prover knows, total could have overshot. What's missing is that total never passes n."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Add an invariant",
  "vo": "So you say it, with an invariant attribute on the loop. Invariant: total is at most n. It's a fact that holds every time the loop is about to test its condition. {s1} Now, at the exit, Creu-zoh has both halves: total is at least n because the loop stopped, and at most n because of the invariant. So total equals n, and the postcondition follows."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "Three loop-free checks",
  "vo": "Here's why invariants work. They cut a loop into three pieces of straight-line code, each checked on its own. {s1} First, the code before the loop must establish the invariant, assuming the precondition. {s2} Second, one pass of the body must preserve it: assume the invariant and the condition, run the body once, and show the invariant again. {s3} Third, the code after the loop must establish the postcondition, assuming the invariant, and that the condition is false. None of the three ever has to think about how many times the loop runs."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "No invariant, and other invariants",
  "vo": "Leave out the invariant, and it defaults to true, which tells the prover nothing. Facts about variables the loop never touches still survive, like x here, which stays ten. Anything about what the loop changes is lost. {s1} One word of warning: invariant means other things too, like type invariants and resource invariants. Here it always means a loop invariant."
 },
 {
  "id": "F15",
  "ch": 3,
  "ti": "Pause: why at most, not less than?",
  "vo": "Your turn. Why is the invariant total at most n, and not total strictly less than n? <gap 4> {s1} Because the strict version isn't true. When n is zero, the loop never runs, and zero is not less than zero, so the first check fails. When n is bigger, the last pass makes total equal to n, so the second check fails. An invariant has to hold every time the condition is tested, including the last time, when the loop is about to stop."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "for loops and produced",
  "vo": "For loops get a helper. Inside a for loop's invariant, you can use produced: the sequence of items the iterator has handed out so far. Before the first pass it's empty, and it grows by one item every time round. {s1} Underneath, Creu-zoh rewrites the for loop as a plain loop that calls next, and appends each item to produced, a snapshot that exists only for the proof. {s2} It also adds two invariants of its own, ahead of yours. The iterator, as it was at the start, produces exactly that sequence and arrives at the current iterator. And produced is well formed. That's what makes produced dot len a count of finished passes."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "Counting, safely",
  "vo": "Here's a typical use: counting the zeros in a slice. The invariant says count is at most the number of indices produced so far. It's the same invariant used by a knights tour example in Creu-zoh's own tests. {s1} It's what rules out overflow. Count only grows when another index comes out, and there are never more of those than the slice's length, so count plus one always fits. {s2} And at the end, every index has been produced, so the postcondition follows: the count is at most the length of the slice."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "Building with stable Rust",
  "vo": "One practical snag. Attributes on loops aren't allowed in stable Rust, so an ordinary cargo build would stop with: attributes on expressions are experimental. {s1} Creu-zoh works around it. In a normal build, the requires and ensures attributes remove the invariant and variant attributes from the loops inside their function. {s2} So a function with a loop invariant needs at least one of them. If it has no real contract, ensures true does the job. It promises nothing, but it clears the loops."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "If it returns",
  "vo": "So far, every proof has had a hidden if. By default, Creu-zoh proves partial correctness: if the function returns, its postcondition holds. A function that loops forever, like this one, satisfies any postcondition, because it never returns at all. {s1} Termination is checked in three places. Logic functions, always, because one that recursed forever could be used to prove false. Ghost code, too. And ordinary functions you mark with check terminates. That's where variants come in."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "A recursive logic function",
  "vo": "A variant is an expression that strictly decreases each time the function calls itself, and can't decrease forever. Here's a logic function that sums a sequence of integers: the last element, plus the sum of everything before it. {s1} Its variant is the sequence's length. Each recursive call gets a sequence one shorter, so the length goes down every time, and since a length can't go below zero, the recursion has to end."
 },
 {
  "id": "F21",
  "ch": 6,
  "ti": "A loop variant",
  "vo": "Loops take variants too. This function is marked check terminates, so its while loop needs one. Variant x: x goes down by one on every pass, and as an unsigned number it can't go below zero. The invariant says x plus result always equals the original x, kept in a snapshot. {s1} So the loop must stop, and when it does, x is zero, and result is the original x."
 },
 {
  "id": "F22",
  "ch": 6,
  "ti": "What can shrink",
  "vo": "Which types can be variants? Any type with a well-founded order, given by the Well Founded trait. Machine integers count, because they're bounded below. Int counts too, but only while it stays at zero or above. Tuples are compared left to right: the first part goes down, or it stays equal while the next part goes down. References and boxes follow whatever they point to. {s1} And if you put a variant on an ordinary function that isn't marked to terminate, Creu-zoh doesn't check it. It warns you instead: variant will be ignored."
 },
 {
  "id": "F23",
  "ch": 6,
  "ti": "Pause: why x >= 0?",
  "vo": "Here's a logic function that adds by moving one from x to y at a time. Its variant is x, an Int. Why does it need the requires, x at least zero? <gap 4> {s1} Because an Int variant only counts while it stays at zero or above. Start at minus one, and the calls go to minus two, minus three, and never reach the base case. The precondition rules that out, so x shrinks toward zero and stops."
 },
 {
  "id": "F24",
  "ch": 7,
  "ti": "A goal in the middle",
  "vo": "Last, proof assert. It puts a goal anywhere in a function body. Here, after setting x to one and y to two, it asserts that x plus y is three. It's written in the same logic as contracts, so it can use views and quantifiers. {s1} Unlike assert, it's never checked at run time. In a normal build it turns into an empty block. Only the provers ever see it."
 },
 {
  "id": "F25",
  "ch": 7,
  "ti": "Stepping stones",
  "vo": "It has two uses. The first is helping the provers. This loop, from Creu-zoh's tests, copies the positive numbers into a new vector, and the bounds check on u at count isn't obvious. {s1} So the code first proves, with a little help, that count is below u's length, as a goal of its own. The indexing then leans on that fact. {s2} The second use is debugging. When a proof fails, put a proof assert halfway through the function and see whether it proves. Move it up or down until you find where your fact stops holding. {s3} You can also mark a proof assert as trusted. Then it isn't proved at all: it's an assumption. Use that rarely, and only on purpose."
 },
 {
  "id": "F26",
  "ch": 8,
  "ti": "Before, after, throughout",
  "vo": "So that's the toolkit. Requires, for what holds before. Ensures, for what holds after. Invariants, for what holds throughout a loop. Variants, for what shrinks. And proof assert, for stepping stones in between. {s1} The prover never ran loop add. It still knows that, for every n, it returns n."
 }
];
