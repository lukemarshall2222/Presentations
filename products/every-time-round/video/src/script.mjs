// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Every Time Round";
export const SLUG = "every-time-round";
export const CHAPTERS = ["Cold open","Contracts, in one frame","The contract","Four ways out","Loop invariants","Reading the goals","Completing the invariant","A for loop","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "A loop, and a test",
  "vo": "Here's a function that adds up the whole numbers from one to n, with a loop. And here's a test: sum up to four should be ten, because one plus two plus three plus four is ten. It passes. {s1} But a test checks one input. A contract can say what the answer is for every n at once, and Creu-zoh can prove it. {s2} This time, though, the function has a loop. Before a prover can check a loop, it needs one more ingredient, and that ingredient is what this video is about."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: Every Time Round",
  "vo": "In this video we'll prove that loop. {s1} We'll write its contract, decide what to do about overflow, find the invariant the loop needs, read the goals the prover gets stuck on, and finally switch to a for loop."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Contracts, in one frame",
  "vo": "First, a quick recap of contracts. A contract sits above a function as attributes. Requires is the precondition: what every caller must promise. Ensures is the postcondition: what the function promises back, where result stands for the value returned. {s1} The at sign is the view operator. It turns a machine integer into a mathematical integer, an Int, which has no ceiling and never overflows, so a contract's arithmetic is exact. {s2} And when cargo creu-zoh succeeds, the postcondition holds for every input the precondition allows."
 },
 {
  "id": "F04",
  "ch": 2,
  "ti": "Triangular numbers",
  "vo": "So what should the contract say? Adding up one to n gives the triangular numbers. Stack one dot, then two, then three, then four, and you get a triangle of ten dots. {s1} Put a second copy next to it, upside down, and the two together make a rectangle, four by five: twenty dots. So the triangle is half of that. {s2} In general, the sum is n times n plus one, over two. And since either n or n plus one is even, that's always a whole number."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "The postcondition",
  "vo": "So the postcondition says: the result, viewed as an Int, equals n times n plus one, over two, all in exact arithmetic. {s1} Running cargo creu-zoh with only equals coma just compiles. That's a quick way to check the contract is well-formed: it typechecks, and it refers to things that exist. {s2} But the full run fails. As it stands, the contract is too naive."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Pause: why can't it be proved?",
  "vo": "Before fixing it, a question. Why can't this contract be proved as it stands? <gap 4> {s1} Because of overflow. sum is a u-sixty-four, and for a big enough n, the true sum is larger than the biggest u-sixty-four. Then sum plus equals i overflows, and the function never returns that answer. The cutoff is just over six billion: n can be at most six billion, seventy-four million, nine hundred and ninety-nine before the sum stops fitting."
 },
 {
  "id": "F07",
  "ch": 3,
  "ti": "A simple bound",
  "vo": "There are several ways out. The simplest is a precondition that keeps n small: say, n below a thousand. {s1} That rules out overflow with lots of room to spare. But it also turns away nearly every input that would have worked fine: everything from a thousand up to six billion."
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "The exact bound",
  "vo": "The second way is exact: require that the answer itself fits. n times n plus one, over two, must be at most the largest u-sixty-four. {s1} Now every n whose answer fits is allowed, and only those. {s2} Notice the precondition is written with views. The multiplication happens on mathematical integers, so the check itself can't overflow. This is the version we'll keep."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Or change the promise",
  "vo": "The other two ways change what the function promises. One allows overflow, and says so: the result is the true sum, modulo two to the sixty-four. {s1} The other gives the result a type big enough for any answer: a u-one-twenty-eight. {s2} One detail in that modulus. It's u-sixty-four max, viewed, plus one, so the addition happens on Ints. Without the view it would be u-sixty-four arithmetic, where max plus one wraps around to zero."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Pause: which ones can be proved?",
  "vo": "So, with the loop exactly as it is, which of these four can actually be proved? <gap 4> {s1} Only the two preconditions. For the wrapping contract, the body still uses a plain plus equals, and Creu-zoh checks every plain addition for overflow, so the body has to use wrapping add instead. And the u-one-twenty-eight version doesn't even compile: sum becomes a u-one-twenty-eight, and Rust won't add a u-sixty-four to it. sum has to be declared as a u-one-twenty-eight, and each i converted as it's added. A contract describes the code. It doesn't change it."
 },
 {
  "id": "F11",
  "ch": 4,
  "ti": "What a loop needs",
  "vo": "Say we keep the exact bound. The contract is now true, but cargo creu-zoh still can't prove it. The problem is the loop. A prover can't run the loop for every possible n; it needs a summary of what the loop keeps true. {s1} That summary is called a loop invariant: a fact that holds when the loop starts, and still holds after every pass through the body. {s2} If it holds on entry, and each pass preserves it, then it holds on exit too, however many passes there were. And that is all the prover gets to know about the loop."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "A first invariant",
  "vo": "Here's a first invariant, written as an attribute just above the while: i is at most n. {s1} On entry, i is zero, so that's true. {s2} In the body, the loop condition says i is below n, so after i goes up by one, i is still at most n. {s3} And at the exit, the loop condition is false, so i is not below n. Together with the invariant, that means i equals n. {s4} You could also write this one without the views. Comparing two machine integers is fine as it is; it's arithmetic where the view matters."
 },
 {
  "id": "F13",
  "ch": 5,
  "ti": "Open the IDE",
  "vo": "That invariant is a start, but cargo creu-zoh still fails, so let's look at what the prover is stuck on. Dash i opens the Why3 IDE, and to focus on one function, you give it that function's Coma file. {s1} Coma files live under verif. Next comes a folder named after the crate, with underscore r-lib on the end, then the module path, and last the function's name, dot coma. {s2} The crate here is called my dash sums. In the folder names, the dash becomes an underscore, just as it does when you name the crate in Rust code."
 },
 {
  "id": "F14",
  "ch": 5,
  "ti": "Five goals",
  "vo": "The tree on the left lists five goals. Each is a verification condition: a fact that must hold at one point in the program. {s1} The first loop invariant goal says the invariant holds when the loop starts. {s2} Inside the body, starting from any i and sum where the invariant and the loop condition hold, i plus equals one must not overflow. {s3} Nor may sum plus equals i. {s4} Then the invariant has to hold again at the end of the body. {s5} And at the exit, the postcondition must hold. It's listed second in the tree, which is just the order the goals happen to be generated in."
 },
 {
  "id": "F15",
  "ch": 5,
  "ti": "Yellow and green",
  "vo": "To see where a goal comes from, click it, and open the lib dot rs tab. The code appears with highlights. Yellow is what the goal is trying to prove: here, the ensures clause. Green marks what it gets to assume: the requires clause, and the invariant. {s1} The two loop invariant goals both highlight the invariant in yellow. But one also highlights the zero that i starts at, so that's the entry check. The other highlights the one in i plus equals one, so that's the check after a pass."
 },
 {
  "id": "F16",
  "ch": 5,
  "ti": "What's stuck",
  "vo": "Some of these already prove. Both invariant goals are fine, and so is i plus equals one: the loop condition says i is below n, so adding one can't overflow. {s1} But sum plus equals i can't be checked, and neither can the postcondition, for the same reason. The invariant says nothing at all about sum. As far as the prover knows, after a few passes sum could be anything."
 },
 {
  "id": "F17",
  "ch": 6,
  "ti": "Pause: what about sum?",
  "vo": "So what's missing? What should the invariant say about sum, each time round? <gap 4> {s1} That sum is the sum of the numbers up to i: the same triangle formula, with i in place of n. sum equals i times i plus one, over two."
 },
 {
  "id": "F18",
  "ch": 6,
  "ti": "Why it's enough",
  "vo": "Check it the same way. {s1} On entry, i and sum are both zero, and zero is the triangle of size zero. {s2} In the body, adding the new i to a triangle of size i gives the triangle of size i plus one: one more row. {s3} At the exit, i equals n, so sum is exactly what the postcondition promises. {s4} And the overflow goal now has what it needs. The new sum is a triangle of size at most n, and the precondition says that fits in a u-sixty-four."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "Proved",
  "vo": "Here's the whole function: the exact precondition, the postcondition, and two invariants. {s1} Run cargo creu-zoh again, and every goal proves. The loop computes the triangle formula, for every n whose answer fits."
 },
 {
  "id": "F20",
  "ch": 7,
  "ti": "A for loop",
  "vo": "A Rust programmer would write this with a for loop: for i in one to n inclusive, add i to sum. {s1} That's harder to verify. A for loop is really an iterator underneath, and the proof has to reason about it. {s2} And the invariant can't talk about i, because it has to hold before the first pass and after the last one, when there's no current value of i at all."
 },
 {
  "id": "F21",
  "ch": 7,
  "ti": "produced",
  "vo": "Instead, Creu-zoh gives every for loop a special variable called produced: the sequence of values the iterator has handed out so far. It starts empty, and each pass adds one element. So its length is the number of passes so far, which is also the last value of i. {s1} The invariant becomes: sum is the triangle whose size is the length of produced. {s2} The other invariant, i at most n, isn't needed any more. i isn't even in scope there, and every for loop also gets an invariant of its own, from the range's specification, which already says what values it can hand out."
 },
 {
  "id": "F22",
  "ch": 7,
  "ti": "One more wrinkle",
  "vo": "In principle that's enough. In practice, the provers don't manage it, probably because of the division. {s1} So multiply both sides by two: twice sum equals the length times the length plus one. It's the same fact, with no division in it, and now the proof goes through. {s2} Small rewrites like this are a normal part of working with automatic provers. When a fact is true but won't prove, try saying it another way."
 },
 {
  "id": "F23",
  "ch": 7,
  "ti": "The for loop, proved",
  "vo": "Here's the for loop version in full: the same contract, one invariant about produced, and no counter to manage. {s1} And cargo creu-zoh proves it."
 },
 {
  "id": "F24",
  "ch": 8,
  "ti": "Proving a loop",
  "vo": "So here's the pattern for proving a loop. Write the contract: what the function does, for every input. {s1} Decide what happens at the edges, like overflow, and say it in the contract, or change the code to match. {s2} Give the loop an invariant: something true on entry, kept by every pass, and strong enough at the exit to give you the postcondition. {s3} And when a goal won't prove, open it, and read what it has to show and what it gets to assume."
 },
 {
  "id": "F25",
  "ch": 8,
  "ti": "Every time round",
  "vo": "A test checks the inputs you thought to try. An invariant is a promise about every pass of the loop, for every n the contract allows. {s1} It holds every time round."
 }
];
