// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Stand-Ins";
export const SLUG = "stand-ins";
export const CHAPTERS = ["Cold open","What to carry in","Three stand-ins","Stubs","Function contracts","Loop invariants","Quantifiers","Putting it together","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Eighteen quintillion turns",
  "vo": "Here's a loop that counts down. x is any u-sixty-four from one upward. The loop takes one off until x is one, and afterwards we assert that x is one. {s1} Kani checks loops by unrolling them: one copy of the body for every turn. This x could be eighteen quintillion, so the loop could run eighteen quintillion times. After ninety seconds, Kani has unrolled five thousand turns, and it's nowhere near the end. {s2} Cap the unrolling at ten turns, and Kani answers at once, and honestly: the unwinding assertion fails. Ten turns weren't enough, and Kani won't pretend they were."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "One line",
  "vo": "Now add one line, just above the loop: a loop invariant, saying x is at least one. {s1} Turn on loop contracts with a dash Z flag, and run Kani again. {s2} Successful. For every u-sixty-four, with no unrolling at all, in a few hundredths of a second. {s3} That line is a stand-in: something smaller than the loop, put in its place, and checked on its own. This video is about stand-ins, for functions and for loops, and what each one costs you."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "What to carry in",
  "vo": "First, four things to carry in. {s1} A proof harness looks like a test, but Kani checks it for every input at once. {s2} Those inputs come from kani any, or kani any where, with a condition, and kani assume narrows them further. When a check fails, Kani picks one input out of all of them, and shows it to you. {s3} Loops are unrolled, up to a bound you set with the kani unwind attribute. If the loop could still go round after the last copy, the unwinding assertion fails. Kani never quietly stops early. {s4} And everything in this video is experimental, so each feature needs its own dash Z flag. Use the attribute without its flag, and Kani stops with an error. Loop invariants are the exception: without their flag, they're silently ignored."
 },
 {
  "id": "F04",
  "ch": 2,
  "ti": "One idea, three stand-ins",
  "vo": "Here's the whole idea, used three ways: put something smaller in the code's place, and check the replacement separately. {s1} A stub replaces a function with one you wrote. Kani doesn't check the stub. You vouch for it. {s2} A function contract replaces a function with its promise: what it needs, and what it gives back. Kani checks that promise once, in its own harness, then uses it at every call. {s3} A loop invariant replaces a whole loop with one arbitrary turn of it. Kani checks it by induction, so there's no bound at all. {s4} And quantifiers, for all and exists, are the words that let one line say something about every element. Three stand-ins, and the words to describe them."
 },
 {
  "id": "F05",
  "ch": 3,
  "ti": "Why stub",
  "vo": "Why would you swap a function out? There are three reasons. {s1} Kani can't model it at all: inline assembly, say. {s2} Kani can model it, but slowly: deserialization code, say, with a long tail of branches for every format it accepts. {s3} Or it's already been checked somewhere else, and you'd rather not pay for it again. {s4} In each case, you write a simpler function, and tell Kani to use it instead. That's a stub, or a mock: one function swapped for another, for one harness, while Kani checks it."
 },
 {
  "id": "F06",
  "ch": 3,
  "ti": "Stubbing rand",
  "vo": "Here's a harness that encrypts some data by ex-or-ing it with a random key, decrypts it the same way, and checks it gets the data back. The key comes from rand's random function. {s1} Run Kani on it, and it doesn't get as far as checking. Kani can't get through rand's code, and the build stops with an internal compiler error. {s2} So stub it. Write mock random, which just returns kani any. Then add the kani stub attribute: in this harness, replace rand's random with mock random. {s3} Run it with dash Z stubbing. Before anything else, Kani tells you which stubs it used. Then one check, and it holds. {s4} Is the swap fair? A random key can be any u-thirty-two, and so can kani any. So nothing the real function could return has been left out."
 },
 {
  "id": "F07",
  "ch": 3,
  "ti": "Pause: a stub that says 42",
  "vo": "Now a second stub. always 42 ignores everything, and returns forty-two, every time. This harness uses it in place of rand's random, and asserts that the key is never zero. A real random u-thirty-two can certainly be zero. So what does Kani report? {s1} <gap 4> {s2} Successful. {s3} And that's correct, for what Kani was asked. It checked your harness against the stub, not against rand, and it printed the stub it used, right at the top. The stub said forty-two, so the key is never zero. {s4} Swap mock random back in, and every u-thirty-two is possible again. Kani picks out zero, and the assertion fails. So a stub must be able to return anything the real function could. Kani trusts it completely."
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "Stubs that don't fit",
  "vo": "A stub has to fit the function it replaces: {s1} the same number of parameters, the same parameter types, the same return type, and the same number of generic parameters, though their names may differ. Trait bounds may differ too, as long as every call can meet the stub's. mock random needs T to be arbitrary, and u-thirty-two is. {s2} Name a stub that doesn't exist, and Kani can't resolve it. {s3} Map one function to two stubs on the same harness, and that's a duplicate. {s4} Take a u-sixty-four where the original takes a u-thirty-two, and Kani tells you exactly which parameter is wrong. These are all compile errors. Kani refuses a stub that doesn't fit, before it checks anything."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "What else can be stubbed",
  "vo": "A few more things can be stubbed. {s1} Functions with no Rust body at all: an extern C function, like a system call, can be stubbed with a Rust one. {s2} Trait methods, named by their full path: this type, as this trait, then the method. That works even when the call goes through dine. {s3} And when many harnesses need the same stubs, a stub set gives the group a name, and each harness uses it with one attribute. {s4} Only functions and methods can be stubbed, though, not types or macros. And while you can stub a private method, it's brittle. It breaks when the code changes."
 },
 {
  "id": "F10",
  "ch": 4,
  "ti": "Every caller pays",
  "vo": "G-C-D finds the greatest common divisor of two bytes, by Euclid's algorithm, calling itself on smaller and smaller pairs. simplify divides a fraction's top and bottom by their G-C-D. {s1} For bytes, the worst case is two neighbouring Fibonacci numbers: G-C-D of two thirty-three and a hundred and forty-four goes eleven calls deep. Kani has to unroll every one of them, for every pair. {s2} So check simplify for every nonzero pair, with no bound, and after two minutes, Kani is still unrolling the recursion. {s3} Bound it at fourteen, and it takes about four seconds. And every caller of G-C-D pays that again, every time."
 },
 {
  "id": "F11",
  "ch": 4,
  "ti": "The contract",
  "vo": "A function contract says what G-C-D guarantees, so its callers don't have to look inside. {s1} It's two attributes. Requires: min and max are both nonzero. Ensures: the result is nonzero, and it divides both inputs. The ensures is a closure. It gets the result, and checks it against the inputs. {s2} Read it as a card. The top half is what callers must promise. The bottom half is what G-C-D promises back. {s3} One more attribute. G-C-D calls itself, and a recursive function with a contract needs the kani recursion attribute. {s4} Inside G-C-D's own check, the requires narrows the inputs, just like assume. Kani never tries a zero, so max mod min can't divide by zero."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "Checking the contract",
  "vo": "To check the contract, write a harness with the kani proof for contract attribute, naming G-C-D. The harness is short: two arbitrary bytes, and one call. The contract does the talking. {s1} Kani assumes the requires, so a zero never gets in. It runs the body for every other pair, and checks the ensures on every result. Three hundred and forty-six checks, none failed, in about twelve seconds. {s2} Delete the requires line, and a zero gets through to max mod min. Kani reports a remainder with a divisor of zero. {s3} Put it back, and it's green again. The body has been checked against the card, for every pair, once."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "The swap: stub_verified",
  "vo": "Here's the caller's harness: two nonzero bytes, simplify them, and check that neither result is zero. Every call to G-C-D in it would be unrolled. {s1} Add the kani stub verified attribute, naming G-C-D. Run it with two flags: dash Z function-contracts, and dash Z stubbing as well. {s2} Now every call to G-C-D is replaced by its contract. Kani prints the verified stub at the top, then: successful. {s3} In about a tenth of a second, where unrolling took four, or never finished. A stub you vouch for is a promise. A verified stub is a promise with a receipt: the proof for contract harness, which has to exist for this to work."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Pause: forget the assume",
  "vo": "Same caller, but this time the harness forgets to rule out zero: the assume line is gone. G-C-D's contract has been verified. So what does Kani report now? {s1} <gap 4> {s2} Failed. And the failing check's description is the requires itself: min is nonzero, and max is nonzero. {s3} At a call, the contract turns round. The ensures is something the caller may assume. The requires is something the caller must show, and with a zero possible, it can't. Inside G-C-D's own proof, the requires was assumed. At every call, it's checked. That's the price of the stand-in, and it's what makes it sound."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Two kinds of stand-in",
  "vo": "So there are two kinds of stand-in for a function. {s1} The kani stub attribute swaps in a function you wrote. Nothing checks it, so you vouch for it. {s2} The stub verified attribute swaps in a contract that has its own harness. Kani has checked it, once, for every input it allows. {s3} And when something fails, the report tells you where to look. A requires that fails at a call is a bug in the caller. An ensures that fails in the contract harness is a bug in the function."
 },
 {
  "id": "F16",
  "ch": 5,
  "ti": "Putting an invariant on",
  "vo": "Here's the countdown loop again. The kani loop invariant attribute goes directly on the while. Inside it is a condition over the loop's variables: here, x is at least one. {s1} An invariant is a fact that's true every time the loop is about to go round. It works on while loops, on loop, and on for loops. If you give several, they all have to hold. {s2} On a single file, Rust needs two feature lines at the top before it accepts an attribute on a loop. Leave them out, and the compiler stops. {s3} And Kani needs dash Z loop-contracts. Leave that flag out, and there's no error at all. Kani ignores the invariant, and goes back to unrolling, forever."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "How Kani uses it",
  "vo": "So how does one line stand in for a whole loop? Kani rewrites the loop into code with no loop in it, in three beats. {s1} First, before the first turn, it asserts the invariant. That's the base case. {s2} Then it forgets which turn this is. It gives x an arbitrary value, and assumes only that the invariant holds. We don't know which turn this is. We only know the flag holds. {s3} If the loop would go round, the body runs once, and the invariant is asserted again. That's the inductive step. Then that path stops, with assume false. One turn, from any state where the flag holds, lands back where it holds."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "The way out",
  "vo": "And if the loop wouldn't go round, Kani carries on after it, knowing two things. {s1} The guard failed, so x is at most one. The invariant holds, so x is at least one. Together, they squeeze x to exactly one. {s2} So the assertion after the loop holds. {s3} Here's the real report, cut to three checks: the invariant before the loop, the invariant after a step, and the assertion. All three succeed. {s4} Two small checks, base and step, and one turn of the loop stands in for all of them. That's induction."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "Too weak, too strong",
  "vo": "Choosing the invariant is the real work, and it goes wrong two ways. {s1} Too weak: an invariant of just true. The base and the step both pass, since true is always true. But after the loop, all Kani knows is that x isn't above one, and zero fits that. The assertion fails. {s2} Too strong: x is greater than one. That holds whenever the loop goes round, but the body can take x from two down to one, where it doesn't. The check after a step fails. {s3} So read the symptom. If the assertion after the loop fails, the invariant is too weak. If the base fails, it's too strong. If the step fails, it could be either. {s4} Start from what you need after the loop, add the bounds on the loop variables, and add how the variables relate."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "Pause: the loop that never ends",
  "vo": "Now break the loop. The decrement is gone: x equals x. For any x above one, this loop never ends. The invariant is still x at least one. What does Kani report? {s1} <gap 4> {s2} Successful. And the assertion after the loop, x equals one, is reported as a success too. {s3} Every check is right. The base holds. One turn keeps x at least one: it keeps everything. And the way out still squeezes x to one. What they prove is: if the loop ends, x is one. They never asked whether it ends. That's called partial correctness."
 },
 {
  "id": "F21",
  "ch": 5,
  "ti": "Does it end?",
  "vo": "So how do you check that a loop ends? Unrolling notices. Give x a small range, one to five, and bound the loop at six turns. {s1} Kani reports that the unwinding assertion fails: after six turns, the loop could still go round. Unrolling notices a loop that doesn't stop. An invariant doesn't look. {s2} Kani does have an attribute meant for this: loop decreases, naming a value that must go down every turn, and is bounded below. But in this version it isn't dependable yet. On this very loop, it reported success. So for now, check that loops end with a small bounded harness, like this one."
 },
 {
  "id": "F22",
  "ch": 5,
  "ti": "Other turns",
  "vo": "Sometimes an invariant needs to talk about other turns of the loop. {s1} on entry of i is i's value just before the loop started: here, a hundred. {s2} prev of i is its value one turn ago. This loop steps down by two, so prev of i is i plus two. Using prev means the loop must run at least once, and Kani checks that too. {s3} And in a for loop, kani index says which turn this is. All three are checked here. They work on while, on loop, and on most for loops. One kind isn't supported: while let."
 },
 {
  "id": "F23",
  "ch": 5,
  "ti": "What the loop may touch",
  "vo": "Two more pieces. {s1} In that arbitrary turn, Kani has to know what the loop might have changed. Usually it works this out itself. The kani loop modifies attribute says it explicitly: only i, and the array a. Everything else is kept as it was. {s2} And loops can sit inside functions with contracts. has loop requires i to be at least two, ensures it returns two, and its loop carries an invariant. {s3} Its proof for contract harness runs with both flags, loop contracts and function contracts, and it verifies. The loop's invariant proves the function's contract. Stand-ins compose."
 },
 {
  "id": "F24",
  "ch": 6,
  "ti": "forall!",
  "vo": "Quantifiers let one line say something about every element. kani for all takes a variable, a range, and a condition. {s1} Here, i runs over zero to ten, and the condition is that v of i equals ten. Kani checks it for every i in the range, and it holds. {s2} Change one element, v of seven, to eleven, and the same assertion fails. {s3} The variable is always a u-size, and the range runs from start to end, with the end left out: zero to ten covers all ten slots. Quantifiers need their own flag: dash Z quantifiers."
 },
 {
  "id": "F25",
  "ch": 6,
  "ti": "exists!",
  "vo": "Its partner is kani exists. {s1} Here, the condition is that v of i equals three, over the whole array. Kani doesn't need every slot to match, only one: a witness. {s2} Slot two holds a three, so it succeeds. The range ends at v's length, and that's fine: the length is fixed at five. {s3} So for all asks every slot. exists needs one witness. For every i, and for some i."
 },
 {
  "id": "F26",
  "ch": 6,
  "ti": "Describing inputs",
  "vo": "Quantifiers also work inside kani assume, and that's where they shine: describing inputs. {s1} a is any array of eight bytes: every one of them, sorted or not. {s2} The assume says: for every i from zero to seven, a of i is at most a of i plus one. Only the sorted arrays get through. {s3} So the first is at most the last, and Kani agrees. One line says sorted, for every array Kani considers."
 },
 {
  "id": "F27",
  "ch": 6,
  "ti": "Bounds must be fixed",
  "vo": "One limit: the range has to be fixed. Here, the end of the range, n, is itself any value up to ten. {s1} Kani's default solver is a sat solver, and it can't encode a quantifier whose bounds aren't constants. {s2} So Kani doesn't let it pass silently. The check fails, and Kani says why: the solver backend doesn't support non-constant bounds. It also tells you which kind of solver can: an S-M-T solver, such as Z-three, chosen with the kani solver attribute. {s3} With a fixed range, the default solver is fine."
 },
 {
  "id": "F28",
  "ch": 7,
  "ti": "Three colours, one harness",
  "vo": "Now all of it together: a harness that sums an array, with no bound in sight. {s1} a is any array of a thousand bytes. {s2} One assume, with a for all: every element is at most twenty. {s3} A for loop adds them up, and its invariant uses kani index: after k turns, the sum is at most twenty times k. {s4} After the loop, the sum is at most twenty thousand. {s5} Run it with loop contracts and quantifiers. Successful, in about a second. No unrolling: the invariant covers every turn, and the quantifier describes all thousand inputs in one line."
 },
 {
  "id": "F29",
  "ch": 7,
  "ti": "The size dial",
  "vo": "How much does that buy? Turn the array length up. {s1} At ten elements, both ways are instant. Unrolled, about a fifth of a second. With the invariant, about a tenth. {s2} At a thousand, unrolling takes about four and a half minutes. The invariant takes about a second. {s3} At a hundred thousand, the invariant takes about two minutes. Unrolling wasn't even tried. {s4} The invariant's cost still grows with the array, because the whole array is still there in the question. What the stand-in removes is the thousand copies of the loop. One caveat: this loop walks the array with itter. Looping over the array by value, the step check failed at a hundred elements in this version."
 },
 {
  "id": "F30",
  "ch": 8,
  "ti": "Recap",
  "vo": "So, to recap. {s1} Stubs replace a function for one harness. Kani checks your code against the stub, so the stub must allow everything the real function could do. {s2} Function contracts: requires and ensures, checked once by a proof for contract harness, then used at every call by stub verified. At a call, the requires must be shown. {s3} Loop invariants: the base case, plus one arbitrary turn, replaces every turn. That proves that if the loop ends, the result holds, so check that it ends separately. {s4} And quantifiers, for all and exists, over a fixed range, say one thing about every element. {s5} Write a harness, let every input be possible, and when the code is too big to unroll, put something smaller in its place, and make Kani check that too."
 }
];
