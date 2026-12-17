// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Up to Sixteen";
export const SLUG = "up-to-sixteen";
export const CHAPTERS = ["Cold open","What to carry in","Every value of a type","Narrowing the cloud","Your own types","Marking a harness","Expecting a panic","Loop bounds","Choosing the solver","Stubs and contracts","Bounded values","kani list","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "It passes for every vector",
  "vo": "Here's a function that reverses a vector. {s1} It has a bug. After sixteen elements it stops reversing, and pushes the default value instead, which for a bool is false. {s2} Here's a Kani harness for it. It asks for any vector of bools up to length sixteen, reverses it twice, and checks that every element comes back where it started. {s3} Kani checks every one of those vectors at once: every length from zero to sixteen, every pattern of trues and falses. {s4} The verdict: verification successful. Not one of them fails."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "One element more",
  "vo": "So the proof is real, and the code is wrong. {s1} Now raise the bound by one: vectors up to length seventeen, and the unwind limit up to eighteen. {s2} This time Kani finds a counterexample. A vector of seventeen bools, the first one true. Reverse it twice with the broken function, and position zero comes back false. Verification failed. {s3} The first proof was true. It just wasn't about what we thought it was about. {s4} This video is about what goes into a harness, what goes on top of it, and how far a proof really reaches."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "What to carry in",
  "vo": "Three things to carry in. Here's a tiny function: halve a byte, then double it. And under it, a harness. {s1} A harness is like a test with no chosen input. Kani finds every function marked the kani proof attribute and checks it. {s2} The input comes from kani any. That's not a random byte. It's all two hundred and fifty-six of them at once. {s3} And the result comes back as a list of checks. Each has a name, function dot class dot number, and a status. Check four failed, so the stamp at the bottom says verification failed. Any odd number breaks it: one halves to zero, and doubles back to zero."
 },
 {
  "id": "F04",
  "ch": 2,
  "ti": "Where any() comes from",
  "vo": "So where does kani any come from? From a trait, Arbitrary. {s1} It has one method that matters, any, and one job: stand for every value of the type. When you write kani any and the type is u-thirty-two, you get this method for u-thirty-two. {s2} There's a helper, any array, which builds an array of N independent any values. You rarely need it by name: asking kani any for an array type does the same job. {s3} Kani implements Arbitrary for the primitive types, and for some standard library types: arrays, tuples, Option, the non-zero integers. The rule behind the list: a type gets any when Kani can represent every value it could hold."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "Three inputs at once",
  "vo": "Here's a function with three inputs: a u-thirty-two, a bool, and an array of ten chars. It asserts that the fourth char isn't a capital Q, but only when the bool is true and the number is seven. The harness asks kani any for all three. {s1} So x is every u-thirty-two, y is both true and false, and z is ten slots, each one any char, independent of the others. {s2} Kani reports a failure: the assertion about the Q. {s3} It doesn't try values one at a time and hope. It found the one combination of three inputs that breaks the assert: y true, x seven, and a Q in slot three."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Pause: a char that isn't?",
  "vo": "Every value means every valid value. A char is stored in thirty-two bits. {s1} But most of those bit patterns aren't a char. There's a gap in the middle, the surrogate range, and everything above the highest Unicode code point is out too. {s2} Here's a harness that takes any char, turns it into a number, and asserts it's in neither of those places. Can kani any hand back a char in the gap, or above the top? {s3} <gap 4> {s4} Never. Verification successful. kani any only makes values that are legal for the type, the same values safe Rust can make."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Valid values, and where it stops",
  "vo": "One more example of the same idea. {s1} A non-zero u-eight is a byte that can't be zero. The type says so. {s2} So when Kani checks two hundred divided by n, the divide-by-zero check passes. any never gives zero for this type. {s3} And here's where it stops. Ask kani any for a Vec of u-eight, and the harness doesn't even compile: Vec doesn't implement Arbitrary. {s4} A vector can be any length. There's no every value that Kani could hold for it. To get one, you have to give it a bound."
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "any_where: keep what fits",
  "vo": "Sometimes every value is too many. Here's a harness that starts with an ordinary u-thirty-two: every value from zero to about four billion. {s1} The first line uses kani any where. It takes a closure, a condition, and keeps only the values that meet it. Here, x less than a thousand. Everything else is gone. {s2} Zoom in, and what's left is the numbers from zero to nine hundred and ninety-nine. {s3} You can read any where as two steps in one line: make any value, then keep only the ones where the condition holds."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "assume: a comb",
  "vo": "The second line narrows it again. {s1} kani assume says x modulo two is zero. It does the same job as any where, as its own line: Kani throws away every path where the condition is false. Every odd number is gone, and what's left is a comb: zero, two, four, and so on. {s2} The function being checked asserts all three facts: under a thousand, even, and at most nine hundred and ninety-eight. All three hold. {s3} And the top end is exactly right: Kani can reach nine hundred and ninety-eight, and never reaches nine hundred and ninety-nine. {s4} One warning. A narrower cloud means a weaker claim. You've proved the function only for the values that are left."
 },
 {
  "id": "F10",
  "ch": 4,
  "ti": "Derive it: a struct",
  "vo": "For your own types, the easiest way in is to derive it. Put derive kani Arbitrary on a struct, and kani any works for it. {s1} A Point gets any x and any y, each a full i-thirty-two cloud. {s2} This function adds the two fields, and Kani finds that the addition can overflow. {s3} For example, the largest i-thirty-two plus one. Deriving Arbitrary gives you every Point, including the ones you didn't think of."
 },
 {
  "id": "F11",
  "ch": 4,
  "ti": "Derive it: an enum",
  "vo": "Enums work the same way. Here's a Status with three variants: Ready, Processing with a u-thirty-two, and Error with a pair of a char and an i-thirty-two. {s1} A derived any can be any variant, with any payload. {s2} This harness matches on it and puts a cover in each arm, at the extremes: Processing with the largest u-thirty-two, Error with the highest char and minus one. Kani reaches all three. {s3} There's one rule. Derive works when every field already implements Arbitrary. A struct with a Vec field doesn't derive: the Vec has no any of its own."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "Write it yourself",
  "vo": "When you want only some values of your type, write the impl yourself. Here's Even, a u-thirty-two that should always be even. {s1} The any method makes any u-thirty-two, assumes it's even, and wraps what's left. {s2} So the cloud of u-thirty-twos becomes a comb. Kani builds its own non-zero u-eight the same way: take any byte, assume it isn't zero, wrap it. {s3} With that, a harness can take any Even and check that halving and doubling gives it back. It verifies. {s4} There's also another way to say which values of a type are valid: the Invariant trait, with one method, is safe."
 },
 {
  "id": "F13",
  "ch": 5,
  "ti": "Written on top of a harness",
  "vo": "Now the second half of a harness: what's written on top of it. Everything Kani needs to know about a harness, apart from its body, goes up there as an attribute. {s1} The first one you've already met. the kani proof attribute turns a function into a proof harness: like a test, especially a property-based test, and allowed to use Kani's API, like kani any. {s2} Then there are attributes that change how it's checked: should panic, unwind, solver, stub, and the contract attributes. {s3} The last two belong to Kani's experimental features. They need a dash Z flag to switch them on. {s4} And a harness is the smallest unit Kani verifies. Each one gets its own verdict."
 },
 {
  "id": "F14",
  "ch": 5,
  "ti": "Collect, then check",
  "vo": "Run kani on a file, or cargo kani on a crate, and it collects every function with the proof attribute. {s1} Each harness is checked on its own, and each one gets its own verdict. {s2} Here's the smallest possible one, asserting one plus one is two. Kani prints checking harness my harness, verification successful, and a final count: one harness verified. {s3} Two rules come with the attribute. A harness can't take parameters. Its inputs come from kani any inside the body, never from a caller. {s4} And the other Kani attributes only go on a harness. Put unwind on a plain function, and Kani refuses to compile it."
 },
 {
  "id": "F15",
  "ch": 6,
  "ti": "Expecting a panic",
  "vo": "Sometimes the right behaviour is a panic. Here's a device with an init method. {s1} The first thing init does is assert that the device isn't initialised yet. So calling init twice should panic, and that's what we want to check. {s2} The harness creates a device and calls init twice. On top of it, next to the proof attribute, goes the kani should panic attribute. It says: this harness is expected to panic. {s3} This is negative verification, the same idea as should panic on an ordinary unit test."
 },
 {
  "id": "F16",
  "ch": 6,
  "ti": "Pause: a check failed",
  "vo": "Here's what Kani reports for that harness. Check one, in Device init, failed: the assertion that the device isn't initialised. One of thirteen checks failed. So, with should panic on the harness, what's the verdict? {s1} <gap 4> {s2} Successful: encountered one or more panics, as expected. The check still fails, exactly as before. should panic only changes how the whole harness is judged."
 },
 {
  "id": "F17",
  "ch": 6,
  "ti": "Three outcomes",
  "vo": "There are three ways a should panic harness can come out. {s1} If no check fails at all, it's a failure: encountered no panics, but at least one was expected. That's what happens if the harness calls init only once. {s2} If the only failures are panics, it's a success, as you just saw. {s3} And if something fails that isn't a panic, it's a failure again. Here a null pointer is dereferenced: that's undefined behaviour, reported as a safety check, not a panic. Undefined behaviour is never what you expected."
 },
 {
  "id": "F18",
  "ch": 6,
  "ti": "What counts as a panic",
  "vo": "So what counts as a panic? Look at the check's name. {s1} It has three parts: the function, the class, and a number. The class decides. {s2} assert, panic, unwrap on None, overflow, indexing out of bounds, dividing by zero: in Kani zero point sixty-eight they all land in the assertion class, and they all count as panics. {s3} There's a catch. should panic can't tell you which panic it saw. Here's init as written, and the harness passes. {s4} Now someone changes init: the assert is gone, and a counter underflows instead. The harness still passes, for a different reason. So use should panic beside positive harnesses that prove what the code does, never instead of them."
 },
 {
  "id": "F19",
  "ch": 7,
  "ti": "Unwinding a loop",
  "vo": "Next, loops. Kani can't check a loop as a loop. {s1} It unwinds it: it copies the body out, once per lap, and puts a check at the end of the copies. Did the loop need more laps than this? That check is the unwinding assertion. If it fails, the proof is incomplete, and verification fails. {s2} With no limit, Kani tries to find the number of laps itself. That doesn't always end. Here the loop runs to n, and n is any u-thirty-two. Kani keeps unwinding, past five thousand laps, and never reaches a verdict. {s3} The kani unwind attribute sets the limit: unwind every loop up to this many times."
 },
 {
  "id": "F20",
  "ch": 7,
  "ti": "Pause: three elements, unwind 3",
  "vo": "Here's a loop that sums a vector, and a harness that sums one, two, three and checks the answer is six. On top: unwind three. Three elements, and a limit of three. What does Kani say? {s1} <gap 4> {s2} It fails, on the unwinding assertion. The limit counts every arrival at the top of the loop, where it asks for the next element. Three elements need four of those: three that go round, and one that finds nothing left and exits. With three, Kani never gets to see the loop end. So it can't promise anything else either: the other two hundred and one checks are undetermined."
 },
 {
  "id": "F21",
  "ch": 7,
  "ti": "Unwind 4",
  "vo": "Raise it to four. {s1} Now the road has its last short segment, the test that exits, and verification is successful. {s2} So the unwind value is the most iterations any loop makes, plus one. Without any attribute, Kani works this one out by itself and also succeeds, because the vector has a fixed length. The attribute matters when it can't. {s3} That's why the reversing harness said sixteen elements, and unwind seventeen."
 },
 {
  "id": "F22",
  "ch": 8,
  "ti": "Choosing the solver",
  "vo": "Inside C-B-M-C there's a sat solver, and you can swap it. {s1} The kani solver attribute picks one for a harness. Here, Cadical, which is the default in Kani zero point sixty-eight. This harness sorts three numbers and checks the result. {s2} The choices are MiniSat, Cadical, Kissat, three S-M-T solvers, Z-three, bitwuzla and C-V-C-five, which you have to install yourself, and a custom sat solver binary. {s3} Same question, different engine. The answer doesn't change. The time it takes can: here about a third of a second for Cadical and MiniSat, half a second for Kissat. {s4} The default can change between versions. So if a harness is only fast with one solver, write that solver down, even if it's today's default."
 },
 {
  "id": "F23",
  "ch": 9,
  "ti": "Stubs",
  "vo": "The attribute list ends with two experimental groups. First, stubs. Here, scaled calls read sensor, which stands for real hardware. {s1} The kani stub attribute on the harness names a function and its replacement. {s2} While Kani checks this harness, every call to read sensor goes to mock sensor instead, which returns any byte. So the proof covers every reading the hardware could give, not just forty-two. That's handy for code Kani can't or shouldn't look into. {s3} Stubbing is experimental. Without the flag, Kani refuses. With dash Z stubbing, the harness verifies."
 },
 {
  "id": "F24",
  "ch": 9,
  "ti": "Contract attributes",
  "vo": "Second, the contract attributes. They let you state what a function or a loop promises, and check that promise once. {s1} proof for contract marks a harness that checks a function against its contract. {s2} stub verified uses a contract that's already been checked in place of the function itself. {s3} requires, ensures, modifies and recursion write the contract on the function. {s4} And loop invariant, loop modifies and loop decreases do the same for loops. All of them are experimental, each with its own dash Z flag."
 },
 {
  "id": "F25",
  "ch": 10,
  "ti": "Every vector up to a bound",
  "vo": "Back to vectors. There's no every vector. {s1} But there is every vector up to a length you choose. {s2} kani bounded any, with a bound of sixteen, gives every length from zero to sixteen, and every element any value. In Kani zero point sixty-eight it needs no extra flag. {s3} It works for more than Vec: a String, or an Option of a Vec, anything that implements the Bounded Arbitrary trait. {s4} A proof with a bounded input is true up to the bound. It says nothing past it."
 },
 {
  "id": "F26",
  "ch": 10,
  "ti": "Both pass",
  "vo": "Here's what a bound costs. On top, a correct reverse. Underneath, the broken one from the start of this video. Both get the same harness: any vector up to length sixteen, reversed twice. {s1} The correct one verifies. {s2} So does the broken one. Same checks, same counts, both green. {s3} This isn't Kani making a mistake. The proof is exactly as strong as its bound, and the bug only shows up past it."
 },
 {
  "id": "F27",
  "ch": 10,
  "ti": "Where the bug lives",
  "vo": "Put the lengths on a line. {s1} The proof covered zero to sixteen. The bug lives at seventeen and up, just past the edge. {s2} Move the bound to seventeen, and the counterexample drops straight out: seventeen elements, the first one true, and after two reversals position zero is false. {s3} A bounded proof says nothing past its bound. It's useful, but it isn't complete, and it's worth trying more than one bound. {s4} Bigger bounds cost more time: for the broken version, about nine and a half seconds at sixteen, and twelve at seventeen."
 },
 {
  "id": "F28",
  "ch": 10,
  "ti": "Your own bounded types",
  "vo": "Your own types can have bounded values too. Derive kani Bounded Arbitrary, written with the kani path. {s1} Then mark the fields that need a bound with the bounded attribute. Everything else is ordinary Arbitrary: here, capacity is any u-size. {s2} With a bound of four, this harness verifies, and a cover shows that length four and the largest capacity are reachable together. {s3} There's one limit. The bound is per type. Mark two fields, and both share the same bound: three here, for both a and b."
 },
 {
  "id": "F29",
  "ch": 11,
  "ti": "kani list: contracts",
  "vo": "Last, a way to see what you've got. cargo kani list, or kani list on a single file, gives an overview of the harnesses and contracts in a project. This crate uses contracts, so it needs the dash Z function-contracts flag. {s1} The first table lists every function with a contract, and the harnesses that check each one. bar has one. foo has two, one for u-thirty-two and one for u-sixty-four. func has one. {s2} And parse has none. Four functions have contracts, and one of them isn't checked by anything. This table is how you'd notice."
 },
 {
  "id": "F30",
  "ch": 11,
  "ti": "kani list: harnesses and files",
  "vo": "The second table lists every ordinary harness, by name: check modify and check new, two in total. {s1} Add dash dash format markdown, or dash dash format json, and you get the same overview as a file you can keep, check in C-I, or track over time. {s2} One thing to keep straight. list only reads the code. It doesn't verify anything. To check the six harnesses, you run cargo kani, and here all six verify."
 },
 {
  "id": "F31",
  "ch": 12,
  "ti": "Recap",
  "vo": "So: up to sixteen. {s1} kani any is every valid value of a type. Arbitrary gives it for primitives and arrays, you can derive it or write it for your own types, and any where and assume narrow it. {s2} Attributes say how a harness is checked. proof marks it, should panic flips the verdict for panics, unwind sets the loop limit, and solver picks the engine. Stubs and contracts are experimental. {s3} A bounded proof is exactly as strong as its bound. bounded any gives every value up to N, and nothing past it. {s4} And kani list shows what you have: harnesses, contracts, and the contracts nothing checks. {s5} A contract with no harness is a promise nobody has checked yet. {s6} Let every input be possible, know how far your proof reaches, and let Kani show you the one that breaks your code."
 }
];
