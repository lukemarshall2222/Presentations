// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "One in Four Billion";
export const SLUG = "one-in-four-billion";
export const CHAPTERS = ["Cold open","What to carry in","Reading the answer","More than panics","Assume, call, assert","Out of bounds","Overflow and arithmetic","Loops and unwinding","What a bounded proof proves","Values of your own types","Bounded collections","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Ten thousand random inputs",
  "vo": "Here's a small Rust function. It sorts a u-thirty-two into size classes, and one branch, deep inside, panics. {s1} A property test throws ten thousand random u-thirty-twos at it. Every one passes. Not one of them broke it. {s2} But there is exactly one bad input: ten twenty-three, the only number above ten twenty-two and below ten twenty-four. Out of four billion values, ten thousand random tries find it about once in every four hundred and thirty thousand runs."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Every value at once",
  "vo": "Now the same function, checked with Kani. A proof harness looks like a test, but its input comes from kani any. {s1} That x isn't one random number. It stands for every u-thirty-two at once. Kani hands the whole cloud to its checker, and the answer comes back almost at once: verification failed, with the panic message. {s2} The value that does it is ten twenty-three. Kani didn't get lucky. It checked every value at once. {s3} This video is about writing harnesses like this one: what Kani checks, how to narrow the inputs, how to handle loops, and how to make values of your own types."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "What to carry in",
  "vo": "Before going further, four things to carry with you. {s1} A proof harness looks like a test: a function with no arguments, marked the Kah-nee proof attribute. The config Kah-nee line above it leaves it out of normal builds. cargo Kah-nee runs every harness in a crate, Kah-nee on a file runs a single file, and the harness flag picks one by name. {s2} Kah-nee any doesn't pick a value. It stands for every value of its type at once. {s3} Kah-nee turns the harness and everything it calls into one logical question for a solver: is there any input that breaks a check? {s4} And the answer. Successful means no value in the cloud breaks anything. Failed means at least one does."
 },
 {
  "id": "F04",
  "ch": 2,
  "ti": "Anatomy of a result",
  "vo": "Here's that failure in full. Kani's report has two parts. {s1} First, the results: one entry per check. A check is one thing that could go wrong. This one has a name, made of the function and the kind of check; a status, failure; a description, here the panic message; and a location: file, line and column. {s2} Then the summary counts how many checks failed, here one of one, and lists each failed check with its file and line. {s3} The last line is the verdict for the whole harness: verification failed."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "Checks you didn't write",
  "vo": "Notice what the harness doesn't have: an assert of its own. We never asked Kani to look for a panic. {s1} It always does. By default, every harness is checked for a whole set of errors: any reachable panic, any failing assert, arithmetic overflow, division by zero, indexing out of bounds, and bad pointer reads. Each place where one of those could happen becomes a check. {s2} And the flip side: if this had come back successful, that would be a proof. No u-thirty-two can make this function panic."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "From failure to a test",
  "vo": "By default, Kani tells you that a check fails, not which input made it fail. To get the input, there's concrete playback. It's an experimental feature, so it's switched on with dash Z concrete playback. {s1} Kani writes the counterexample into your source file as a unit test. The input is stored as bytes: two fifty-five, three, zero, zero, which is ten twenty-three. {s2} Run it, and it fails as an ordinary test, with the same panic. Kani hands you the input as a test you can run, debug and keep."
 },
 {
  "id": "F07",
  "ch": 3,
  "ti": "A null pointer",
  "vo": "Kani finds more than panics. Swap the panic for something worse: an unsafe read through a null pointer. {s1} These days the compiler stops this one itself. Dereferencing a null pointer is a hard error, denied by default. {s2} Switch the lint off, just for the demo, and Kani still finds it. The read happens when x is ten twenty-three, and Kani knows that address is null. The check that fails is a safety check: null pointer dereference occurred."
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "One the compiler can't see",
  "vo": "Here's one the compiler doesn't complain about at all. Make that branch return one, shifted left by x. {s1} It builds, with no warnings. Kani reports a failure: attempt to shift left with overflow. {s2} The only input that reaches this line is ten twenty-three, and a u-thirty-two has thirty-two bits. Shifting by more than the width of the type is an overflow. Rust checks for it in debug builds; Kani checks it for every input that can reach it."
 },
 {
  "id": "F09",
  "ch": 4,
  "ti": "Say what you expect",
  "vo": "This function seems built for a few thousand inputs, so let it say so. The panic branch now returns four, and the function starts with an assert: x is less than four thousand and ninety-six. {s1} Now run the old harness, which still hands it every u-thirty-two. {s2} It fails, on the new assert. {s3} That's not interesting. Of course a caller who breaks the function's precondition gets a failure. The harness has to call the function the way it's meant to be called."
 },
 {
  "id": "F10",
  "ch": 4,
  "ti": "Narrow the cloud",
  "vo": "Here's a harness that calls it properly. {s1} kani assume narrows the cloud. It doesn't check anything. It tells Kani: only consider inputs where this holds. Now x runs from zero to four thousand and ninety-five. {s2} Then call the function, and assert what should come out: y is less than ten. {s3} Two checks, both successful, and the harness verifies. {s4} One thing that trips people up. The description is always the assertion's text, assertion failed, even when the check succeeds."
 },
 {
  "id": "F11",
  "ch": 4,
  "ti": "The pattern",
  "vo": "That's the shape of most harnesses. {s1} First, set up the inputs, and assume what callers promise. {s2} Then call the code. {s3} Then assert what should come out. {s4} It's the shape of a good property test, too. The difference is that the inputs are every value, not a sample. {s5} One caution. Every assume removes inputs from the proof. Keep only the ones callers really promise, or you'll prove something about inputs that never got checked."
 },
 {
  "id": "F12",
  "ch": 5,
  "ti": "The wrap that overshoots",
  "vo": "Next, an index that goes out of bounds. This function is meant to wrap a too-large index back into range: take the index modulo the length. But there's a plus one. {s1} The remainder runs from zero to the length minus one, so adding one can land one past the end. {s2} Safe Rust checks every index at run time, so a property test trips over this at once: index out of bounds, the len is one but the index is one."
 },
 {
  "id": "F13",
  "ch": 5,
  "ti": "Remove the guard rail",
  "vo": "Now take away the guard rail. Read through a raw pointer instead, in an unsafe block. The bug is the same. {s1} The read still lands one past the end, on memory that belongs to something else. {s2} But now the property test passes. Reading past the end doesn't have to crash. {s3} That's what makes undefined behaviour so hard to find: the program carries on, with a wrong value or worse."
 },
 {
  "id": "F14",
  "ch": 5,
  "ti": "Kani on the unsafe version",
  "vo": "Now Kani, on the unsafe version. The harness picks a size, assumes it's below four thousand and ninety-six, picks any index, builds a vector of that size, and calls the function. {s1} Kani reports it: dereference failure, pointer outside object bounds. Kani checks every pointer read, whether or not anything would crash. {s2} Here's one counterexample: a vector of twenty-seven elements, and a huge index. The index modulo twenty-seven is twenty-six, and plus one is twenty-seven: one past the end. {s3} And why three hundred and fifty-five checks? Most of them are inside Vec. Kani checks the library code your harness runs, too. Seven are unreachable: code this harness can never get to."
 },
 {
  "id": "F15",
  "ch": 5,
  "ti": "Fix it, and both verify",
  "vo": "Put the two versions side by side. {s1} Kani finds the bug in both: in the safe one, an index out of bounds; in the unsafe one, a pointer outside its object. The same bug, reported in the words of each version. {s2} Delete the plus one, and both verify. {s3} That's a proof: no vector up to four thousand and ninety-five elements, and no index at all, makes either version go wrong."
 },
 {
  "id": "F16",
  "ch": 6,
  "ti": "Division by zero",
  "vo": "A quick one. Say you fix the bounds bug carelessly, and drop the check for an empty slice along with the plus one. {s1} Now the remainder divides by the length, and the length can be zero. {s2} Kani reports it as an arithmetic error, not a bounds error: attempt to calculate the remainder with a divisor of zero."
 },
 {
  "id": "F17",
  "ch": 6,
  "ti": "Adding two numbers",
  "vo": "Integer overflow next. This function adds two u-thirty-twos. {s1} Kani finds two values whose sum runs off the end: attempt to add with overflow. A debug build panics here. A release build wraps round silently, unless you turn overflow checks back on. {s2} If wrapping is what you meant, say so, with wrapping add. Then Kani reports zero of zero failed. That's not a typo: the plus was the only thing that could go wrong, so there's nothing left to check."
 },
 {
  "id": "F18",
  "ch": 6,
  "ti": "Pause: the midpoint",
  "vo": "Here's a classic: the midpoint of two numbers, as found in many binary searches and quicksorts. {s1} Low plus high can overflow, and Kani says so. That bug sat in real binary searches for years. {s2} The usual fix: low, plus half the distance from low to high. There's no more low plus high, and the harness is unchanged: both values come from kani any. So, does Kani accept it now? {s3} <gap 4> {s4} No. Attempt to subtract with overflow. Nothing stops a caller passing high smaller than low, and then high minus low goes below zero, in a type that can't."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "Assume, then prove it right",
  "vo": "Here's one way through. {s1} Assume a is at most b, and then assert more than no overflow: the result equals the midpoint worked out in sixty-four bits, where the sum can't overflow. Zero of eight failed. Kani has proved the answer right, for every valid pair. {s2} But that assume is a new way to call the function wrong. Every caller now has to promise that low is at most high. {s3} Or compute in sixty-four bits in the first place. The assume goes, and the same assertion verifies: zero of seven failed. {s4} Two different ways to compute the same thing, proved equal: that's often the most practical meaning of correct."
 },
 {
  "id": "F20",
  "ch": 7,
  "ti": "The off-by-one",
  "vo": "Now loops. This function zeroes the first length bytes of a buffer, and ignores calls where the length is too big. {s1} With a length of ten and a buffer of ten, it writes zero, one, two, all the way to nine. {s2} And then once more. The range includes length itself, so an eleventh pass writes one past the end. The bug only shows on the very last pass, with the very largest length."
 },
 {
  "id": "F21",
  "ch": 7,
  "ti": "A loop Kani can't finish",
  "vo": "Here's a harness for it. It fixes a limit of ten, fills a buffer of that size with ones, picks any length up to the limit, and calls the function. There's no loop bound yet. {s1} Kani doesn't run the loop. It copies the loop's body out, once per pass, and only then asks the solver. Here it can't tell when to stop copying: the length is symbolic, so the copies just keep coming. Iteration five thousand, and counting. {s2} After four minutes there's still no verdict, and no sign of one."
 },
 {
  "id": "F22",
  "ch": 7,
  "ti": "The unwind bound",
  "vo": "So Kani needs a bound, and the kani unwind attribute gives one: here, deliberately too low. {s1} Kani copies the body once, and cuts the loop there. At the cut, it adds one more check, the unwinding assertion: no path needs another pass. {s2} It fails. The bound is too low, and Kani tells you so. It doesn't pretend that one copy was the whole loop. {s3} Fifty-one other checks come back undetermined: not passed, not failed, just not checked."
 },
 {
  "id": "F23",
  "ch": 7,
  "ti": "Raise it",
  "vo": "So raise it. The unwind flag on the command line overrides the attribute for one harness, which is handy while you experiment. {s1} At ten, it's still the unwinding assertion. {s2} At eleven, the unwinding check passes, and a different failure appears: index out of bounds, on line twelve. Ten isn't enough, because the buggy loop starts an eleventh pass. Eleven is, and now we can see the real bug."
 },
 {
  "id": "F24",
  "ch": 7,
  "ti": "Pause: how high to unwind",
  "vo": "Now fix the bug: the range stops before length, so the loop runs at most ten times. And the harness says unwind ten. The loop now runs at most ten times. With an unwind of ten, what does Kani report? {s1} <gap 4> {s2} The unwinding assertion fails again. One of thirty-seven failed, thirty-six undetermined. {s3} Raise it to eleven, and it verifies. {s4} The bound counts loop tests, not passes. Ten passes need an eleventh test: the one that finds the loop is over. So the unwind bound is one more than the most passes the loop can make."
 },
 {
  "id": "F25",
  "ch": 7,
  "ti": "Where a bound can come from",
  "vo": "A bound can come from three places. {s1} Best is the attribute on the harness: it lives with the code it's about. {s2} The default unwind flag sets a bound for every harness that doesn't have its own. A harness's own attribute still wins. {s3} And the unwind flag overrides one harness, so it only works together with the harness flag. That one's for experimenting. {s4} One more trick: set the default unwind to one in your workspace's Cargo dot toml, under Kani's flags. Then every harness with a loop stops quickly, until it states a real bound."
 },
 {
  "id": "F26",
  "ch": 8,
  "ti": "The guarantee, drawn to scale",
  "vo": "So what has this harness proved? Something exact: no length up to ten breaks the function. Beyond the fence, at eleven and up, it says nothing at all. That's a bounded proof. {s1} Raising the bound costs time. With the fixed loop, a limit of twenty takes Kani about a seventh of a second, fifty about half a second, and a hundred about one and a half. This loop is cheap. Others get expensive at five passes. {s2} And some bugs only appear on big inputs. A parser might need twenty characters or more before it misbehaves, which is where bounded proofs get hard."
 },
 {
  "id": "F27",
  "ch": 8,
  "ti": "The recipe",
  "vo": "Here's the recipe. {s1} One: bound the problem in the harness, with a limit like this one. {s2} Two: start from a guess for the unwind bound, and raise it until the unwinding assertion passes. {s3} Three: if that gets slow, shrink the problem, not the unwind. A lower unwind just brings the failure back. {s4} Kani always tells you whether the bound was enough. Choosing a problem size that's worth proving is up to you."
 },
 {
  "id": "F28",
  "ch": 9,
  "ti": "Only valid values",
  "vo": "Back to kani any, and the values it can produce. Kani is bit-precise. For a u-thirty-two, every one of the four billion bit patterns is a valid value, so kani any covers them all. {s1} For a non-zero u-thirty-two, the all-zero pattern isn't a valid value. So it never comes out. {s2} A bool is a byte, but only two of its two hundred and fifty-six patterns are valid: zero and one. {s3} Kani considers every bit pattern the type allows, and only those. A value Rust says can't exist never comes out of kani any."
 },
 {
  "id": "F29",
  "ch": 9,
  "ti": "The inventory",
  "vo": "Now a type of your own. An inventory maps product ids to quantities, and a quantity is a non-zero u-thirty-two: a product in stock never has zero of it. Update puts a quantity in, and get reads it back. {s1} The harness starts with an empty inventory, and takes the id and the quantity from kani any. It also asserts that the quantity isn't zero. {s2} The unwind of three is there because a vec map looks up keys with a loop. {s3} The last line is the property: whatever goes in with update comes back out of get."
 },
 {
  "id": "F30",
  "ch": 9,
  "ti": "Pause: can `kani::any()` be zero?",
  "vo": "Here's that first assertion on its own: a non-zero u-thirty-two from kani any, and an assert that it isn't zero. kani any stands for every value. So, can Kani find a zero here? {s1} <gap 4> {s2} No. It verifies. kani any stands for every valid value, and for a non-zero u-thirty-two, zero isn't one. Change the type to a plain u-thirty-two, and the same assertion fails at once. {s3} And the whole inventory harness verifies: what goes in with update comes back out of get, for every id and every quantity."
 },
 {
  "id": "F31",
  "ch": 9,
  "ti": "Your own types",
  "vo": "For your own types, derive Kani's Arbitrary trait. The kani crate only exists when Kani builds your code, so the derive goes behind a config attr. {s1} Now kani any of Rating stands for all three variants. A derive works when every field already has a kani any, and a harness asserting the rating is one, two or three verifies. {s2} For a type from another crate, where you can't add a derive, write a function that builds one from simpler values: match on kani any. Zero is One, one is Two, anything else is Three. As a random generator, this would almost always say Three. {s3} But Kani isn't sampling. It sees three branches, and checks all three."
 },
 {
  "id": "F32",
  "ch": 10,
  "ti": "No argument, no bound",
  "vo": "Collections need one more idea. {s1} kani any works for an array, because its size is part of its type: four bytes, every value of each. {s2} A vector could be any length, and kani any takes no arguments, so it has nowhere to put a limit. {s3} So give the bound yourself. Either build the collection: start empty, and add a bounded, nondeterministic number of entries. Or derive Bounded Arbitrary, and pass the bound as a parameter."
 },
 {
  "id": "F33",
  "ch": 10,
  "ti": "Build it yourself",
  "vo": "Here's a builder for the inventory. It picks a size, assumes it's at most the bound, and inserts that many entries, each with any id and any quantity. {s1} That gives up to bound entries. For exactly bound, drop the size and loop bound times. {s2} Start the inventory harness from inventories built this way. Up to one entry verifies in about six seconds, up to two in about nine, exactly two in about seven. Note that the unwind goes up with the bound. {s3} Keep these bounds small. Heap structures of unknown size are where Kani slows down fastest."
 },
 {
  "id": "F34",
  "ch": 11,
  "ti": "Recap",
  "vo": "So, four things to take away. {s1} Kani checks a lot without being asked: panics, failed asserts, overflow, division by zero, out-of-bounds indexing and bad pointer reads, in your code and in the library code it calls. {s2} A harness has a shape: assume what callers promise, call the code, assert what must come out. {s3} Loops need a bound: an unwind of one more than the most passes. The unwinding assertion tells you when it's too low, and the proof only covers problems up to the size you chose. {s4} And kani any means every valid value. Derive Arbitrary for your own types, and build collections with an explicit bound. {s5} A harness proves a loop only up to its bound. Kani can also check a function once against a contract, then rely on that contract wherever the function is called. {s6} Write a harness, let every input be possible, and let Kani show you the one that breaks your code."
 }
];
