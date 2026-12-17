// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Write, Measure, Replay";
export const SLUG = "write-measure-replay";
export const CHAPTERS = ["Cold open","What to carry in","Experimental means `-Z`","The harness Kani writes","Which functions get one","What goes into it","Contracts","60 seconds, 20 rounds","What green promises","Coverage","Concrete playback","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Four functions, no harnesses",
  "vo": "Here's a small Rust crate with four functions. estimate size sorts a number into one of five size classes. average and midpoint both find the middle of two numbers. And initial returns the first character of a name. There are no tests here, and no harnesses. {s1} Now run one command: cargo kani autoharness, with dash Z autoharness. {s2} Kani picks three of the four functions to check, and sets initial aside, with a reason. {s3} Then it checks each one for every possible input. midpoint passes. average fails, and so does estimate size. Kani wrote a harness for three functions, checked every input, and found two bugs. We didn't write a line."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Write, Measure, Replay",
  "vo": "But a result is only half the story. {s1} estimate size failed. Which input broke it? {s2} midpoint passed. But did its checks actually reach every line? {s3} That's three jobs. Write the harnesses. Measure how much of the code they reached. And replay a failure as an ordinary test you can step through. Kani has a tool for each of them, and all three are experimental. {s4} This video is about all three: write, measure, replay."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "What to carry in",
  "vo": "First, four things to carry in. {s1} A proof harness is a test with every input. kani any stands for every u-thirty-two at once, so this one call checks estimate size for all four billion of them. {s2} Assumptions narrow that cloud. With kani assume, x less than four thousand and ninety-six, inputs the assumption rules out are never checked. {s3} Each check gets a status, and one failure fails the harness. Here the panic is reachable, so the verdict is failed. {s4} And proofs are bounded. Kani unrolls each loop a fixed number of times. If that isn't enough, it says so with a failed unwinding assertion. It doesn't stay quiet."
 },
 {
  "id": "F04",
  "ch": 2,
  "ti": "Experimental means -Z",
  "vo": "All three tools sit behind a flag, because they're experimental. {s1} Ask for autoharness without it, and Kani refuses: the autoharness subcommand is unstable and requires dash Z autoharness. {s2} Add the flag, and it runs. {s3} The other two work the same way. Coverage is the coverage option, and its key is dash Z source-coverage. Concrete playback is the concrete playback option, and its key is dash Z concrete-playback. {s4} dash Z is short for dash dash unstable, and kani dash dash help lists every feature. The flag means you always know when you're using one, because experimental options and output can change from one version to the next."
 },
 {
  "id": "F05",
  "ch": 3,
  "ti": "The harness you would have written",
  "vo": "Here's the harness you'd write by hand for estimate size: make an arbitrary x, then call the function. {s1} Look at its shape. Nothing in it is really about estimate size. For any function f, make each argument with kani any, then call f. {s2} That's so predictable that Kani can write it for you. For every function it can, it makes one of these harnesses, and checks everything that can go wrong inside: panics, overflow, division by zero, bad memory access. {s3} These harnesses live inside Kani, and your source doesn't change. Use cargo kani autoharness for a package, or kani autoharness with a file name for one file. Either way, with dash Z autoharness."
 },
 {
  "id": "F06",
  "ch": 3,
  "ti": "Output in three stages",
  "vo": "The output comes in three stages. {s1} Before anything runs, two tables: the functions Kani selected, and the ones it skipped, each with a reason. {s2} Then the harnesses run in parallel, one checker per thread, so results arrive in whatever order they finish. Every line is tagged with its thread, and each harness prints a short verdict. If memory runs out, dash j caps the number of threads. {s3} At the end comes the summary table, successes first, and one line with the totals. That table is the one to read."
 },
 {
  "id": "F07",
  "ch": 3,
  "ti": "One at a time, in full",
  "vo": "When you want to read one failure in full, add output-format regular. {s1} Now the harnesses run one at a time, and each prints every check, the way plain Kani does. estimate size: check one, status failure, oh no, a failing corner case, at line ten. {s2} average fails a different check: attempt to add with overflow. a plus b is computed as a u-thirty-two, and two big u-thirty-twos add up past the top of the range. {s3} midpoint halves first, so nothing overflows, and every check passes. {s4} So the terse output is for scanning a crate, and regular output is for reading one failure."
 },
 {
  "id": "F08",
  "ch": 4,
  "ti": "Who's eligible",
  "vo": "Which functions get a harness? {s1} Every function defined in the crate you're checking is a candidate: free functions, methods, trait implementations. Functions from your dependencies are not. {s2} Each candidate goes through a row of checks, in a fixed order. Can it run outside compile time? Is it generic, with no type that fits? Does it have a body? Does it match your filters? Can Kani make every one of its arguments? {s3} The first check a function fails is the reason it's skipped, and usually that's an argument Kani can't make. initial takes a string slice, which needs a flag. lookup takes a hash map, which has no Arbitrary implementation. The table tells you which argument, and why."
 },
 {
  "id": "F09",
  "ch": 4,
  "ti": "Choosing by name",
  "vo": "You can also choose functions by name. {s1} include-pattern takes a regular expression, and this one selects average alone. The other three are skipped: did not match provided filters. {s2} The pattern is matched against the function's path, with the crate name in front: sizes, colon colon, average. There's an exclude-pattern too, and when a function matches both, exclude wins. {s3} And to see what would run without running anything, add dash dash list. It prints the tables, and the checker never starts."
 },
 {
  "id": "F10",
  "ch": 4,
  "ti": "Generics: one type, chosen for you",
  "vo": "Generic functions need one more choice. not equal takes two values of any type T that implements E-Q, and panics if they're equal. {s1} Kani can only check concrete code, so it picks a type for T. It tries i-thirty-two first, then u-thirty-two, u-size, u-eight and other common types, until one fits the bounds. {s2} Here i-thirty-two fits. The harness checks not equal of i-thirty-two, finds two equal values, and the name in the table says which instantiation was checked. {s3} And that's the only one. A pass for i-thirty-two would tell you nothing about u-eight, or String, or a type of your own."
 },
 {
  "id": "F11",
  "ch": 5,
  "ti": "Values Kani can make",
  "vo": "So what goes into each harness? {s1} For a type that implements Arbitrary, like u-thirty-two, it's kani any: every value at once. {s2} For a reference, Kani makes a value, keeps it alive for the whole harness, and passes a reference to it. {s3} Structs and enums don't need anything from you. Point has private fields and no derive, and Kani still builds one, field by field, each field from its own cloud. For an enum, it picks a variant too. {s4} So manhattan gets checked for every point, and it overflows: two absolute values can add up past the top of an i-thirty-two. And the absolute value of the smallest i-thirty-two overflows as well."
 },
 {
  "id": "F12",
  "ch": 5,
  "ti": "Vectors and slices of numbers",
  "vo": "Vectors and slices of numbers get no length bound that you set. {s1} A vector of u-eight can be any length. Assert that it's shorter than twenty, and Kani finds a longer one: failure. {s2} A slice of u-eight behaves differently. The same assert passes. {s3} That's because, in this version, a slice of numbers holds at most sixteen elements, and the table doesn't mark it. A vector can be any length. So when length matters, check what you were given."
 },
 {
  "id": "F13",
  "ch": 5,
  "ti": "Strings: opt in, and know the bound",
  "vo": "Strings are different again. {s1} A function that takes a string slice is skipped, unless you opt in. {s2} Pass bounded-arguments, and initial gets a harness. Its row in the table is marked bounded. {s3} Bounded means small. Strings get up to four bytes, and slices of other types up to sixteen elements. short name asserts that its name is at most four bytes long, and it passes, because no longer string was ever tried. {s4} The note under the table says so: the results only hold up to the bounds. A bounded green means there's no bug in anything this small. Strings are capped low because reasoning about U-T-F eight is expensive."
 },
 {
  "id": "F14",
  "ch": 6,
  "ti": "Contracts: assumed in, checked out",
  "vo": "If a function has a contract, its automatic harness checks the contract. {s1} Here's ratio plain: n divided by d, with no contract. Its harness tries every d, including zero, and fails: attempt to divide by zero. {s2} ratio is the same function with a contract. It requires that d is not zero, and ensures the result is at most n. Now Kani says it's checking ratio's contract. The precondition is assumed on the way in, so zero never reaches the division. The postcondition is checked on the way out, and every check passes. {s3} In the table, ratio's harness is a proof for contract. And dash Z autoharness turns on function contracts and loop contracts by itself, so you don't need those flags."
 },
 {
  "id": "F15",
  "ch": 6,
  "ti": "Assumed means trusted",
  "vo": "There's a catch. Whatever you write in requires is assumed, not checked. {s1} Here that's fine. d is not zero is exactly what the division needs. {s2} But make the precondition stronger than it needs to be, say d greater than a hundred, and the harness still passes. {s3} Every d from one to a hundred is a value a real caller could pass, and none of them was tried. A precondition that's too strong hides inputs. {s4} And autoharness doesn't read the safety rules in an unsafe function's doc comments. If callers have obligations, write them as requires."
 },
 {
  "id": "F16",
  "ch": 7,
  "ti": "Two limits on every automatic harness",
  "vo": "Every automatic harness runs under two limits, so that one slow function can't hold up the rest. {s1} A timeout of sixty seconds. {s2} And a loop bound of twenty: each loop is unrolled at most twenty times. Unwinding checks stay on, so a loop that needs more turns fails, instead of being quietly cut short. {s3} Harnesses you wrote yourself, checked in the same run, keep the limits they'd have anyway. {s4} To change the loop bound, pass default-unwind. The timeout option is itself unstable, so changing it needs dash Z unstable-options as well."
 },
 {
  "id": "F17",
  "ch": 7,
  "ti": "Pause: which loop gets through?",
  "vo": "Your turn. digits counts the decimal digits of a u-thirty-two, dividing by ten each time round. bit count counts the one bits of a u-sixty-four, shifting right by one each time. Each loop is unrolled twenty times. Which function passes? {s1} <gap 4> {s2} digits passes. A u-thirty-two has at most ten digits, so its loop turns at most nine times. bit count fails its unwinding assertion, because a u-sixty-four can need sixty-four turns. {s3} And Kani prints a reminder under the table: automatic harnesses run with a sixty-second timeout and an unwinding bound of twenty. This failure isn't a bug in bit count. It's the bound, and Kani says so."
 },
 {
  "id": "F18",
  "ch": 7,
  "ti": "Raise the bound",
  "vo": "So raise the bound. {s1} With default-unwind sixty-five, both functions pass, and the reminder is gone. {s2} Why not sixty-four? Sixty-four turns need a sixty-fifth unrolling to see the loop end. With sixty-four, bit count still fails. {s3} Kani never quietly stops at the bound. A loop that needs more turns fails its unwinding check, so a green result means every turn was checked."
 },
 {
  "id": "F19",
  "ch": 8,
  "ti": "The fine print on a green row",
  "vo": "So what does a green row promise? {s1} Success means no check failed for any input the harness generated. The word that matters is generated. {s2} Some limits you've already met. One instantiation of each generic function. Bounded strings and slices. And slices of numbers capped at sixteen. {s3} Others are quieter. Arguments never share storage. Closures are modelled as returning anything and changing nothing. Raw pointers are always aligned and never dangling. Green means none of the inputs Kani made breaks it. The question is always which inputs Kani made."
 },
 {
  "id": "F20",
  "ch": 8,
  "ti": "Pause: two cells",
  "vo": "Here's a function that takes two references to cells. It sets a to one, sets b to two, and asserts that a still holds one. Can a caller make this assert fail? And what will autoharness report? {s1} <gap 4> {s2} Autoharness reports success. Its harness gives a and b a cell each, so writing to b never touches a."
 },
 {
  "id": "F21",
  "ch": 8,
  "ti": "The caller Kani didn't imagine",
  "vo": "But a caller can pass the same cell twice. {s1} Then a and b point at one cell. a dot set one writes one, b dot set two overwrites it with two, and the assert fails. {s2} So write that caller as a harness of your own: same cell twice. {s3} Run the same command, and you get two summaries. Your harness fails, and the automatic one still says success. {s4} Autoharness never passes the same thing twice; real callers can. An automatic harness is a fast first pass. The harness you write is where you say what callers really do."
 },
 {
  "id": "F22",
  "ch": 9,
  "ti": "A green that may not mean much",
  "vo": "Now, measuring. Here's a second version of estimate size. It asserts that x is below four thousand and ninety-six up front, and the corner case now returns four instead of panicking. The harness assumes x is below four thousand and ninety-six, and checks that the result is under ten. {s1} It passes. {s2} But a pass only covers the code the harness reached. If someone narrows the assumption later, or the function grows a new branch, the harness can stay green while part of the code goes unchecked. {s3} So ask Kani for coverage: cargo kani with the coverage option, dash Z source-coverage, and the harness name."
 },
 {
  "id": "F23",
  "ch": 9,
  "ti": "Reading the coverage report",
  "vo": "Kani verifies the harness, and then prints the coverage. {s1} It's a list of regions, grouped by function. {s2} Each region names a span of source, from a line and column to a line and column, and it's marked covered when some input reached it. Twenty, twenty to twenty, twenty-one is exactly one character: the nine in return nine. Here, every region was reached. {s3} The same results are also saved under the target directory."
 },
 {
  "id": "F24",
  "ch": 9,
  "ti": "Pause: narrow the assumption",
  "vo": "Now narrow the assumption. {s1} x below twenty forty-eight, instead of four thousand and ninety-six. Will verification still pass? And which region won't be reached? {s2} <gap 4>"
 },
 {
  "id": "F25",
  "ch": 9,
  "ti": "Same green, one region dark",
  "vo": "Verification still passes. {s1} Same green verdict, same summary line. {s2} But one line in the report has changed. Twenty, twenty to twenty, twenty-one is now uncovered: the nine in return nine. {s3} No input ever got past twenty forty-eight, so nothing in that branch was checked. Coverage is how you catch a harness that has stopped looking."
 },
 {
  "id": "F26",
  "ch": 10,
  "ti": "The input, as a test",
  "vo": "Last, replay. Go back to the harness that failed. Somewhere in that cloud of inputs is one that hits the panic. {s1} Add dash Z concrete-playback, and concrete playback equals print. {s2} Kani prints a unit test. It has the harness name, a comment saying which check failed, and a list of concrete values. {s3} Each kani any gets the bytes of the value that broke the code, in the order the calls happen. Here there's one: two fifty-five, 3, 0, 0. Those are the four bytes of a u-thirty-two, lowest first, and together they make ten twenty-three. {s4} The one input that hits the panic, as an ordinary test."
 },
 {
  "id": "F27",
  "ch": 10,
  "ti": "Reading the values",
  "vo": "print is also the quickest way to see what kani any chose. This harness makes a u-eight called a, and a u-sixteen called b, and asserts that both are even. {s1} The test holds two values: two fifty-four for a, and sixty-five thousand, five hundred and thirty-five for b. {s2} two fifty-four is even, so the left side holds. {s3} sixty-five thousand, five hundred and thirty-five is odd. Halve it and double it, and you get sixty-five thousand, five hundred and thirty-four. So the right side fails. The bug is in b, not a."
 },
 {
  "id": "F28",
  "ch": 10,
  "ti": "Into your source, and run it",
  "vo": "To put the test in your source, use inplace instead of print. {s1} Kani adds the test to the file, right under the harness. {s2} Commit first, so it's easy to undo. And running it again won't add the same test twice. {s3} Then play it back with cargo kani playback, dash Z concrete-playback, and the test's name. The output is the one you know from cargo test: running unit tests, the test fails, panicked at line six. {s4} Now it's a test like any other. Run it, set a breakpoint in rust G-D-B or L-L-D-B, and step through."
 },
 {
  "id": "F29",
  "ch": 10,
  "ti": "Covers, and the limits",
  "vo": "Covers work too. {s1} A reachable cover gives you an input that reaches it. Here, the corner case is satisfied, and playback writes a test with ten twenty-three. {s2} A few limits. You get one test for each failing check. And play it back with the same Kani version, and the same options. {s3} Concrete playback isn't available with autoharness. To replay an automatic failure, write the harness yourself, then play it back."
 },
 {
  "id": "F30",
  "ch": 11,
  "ti": "Write, Measure, Replay",
  "vo": "So: write, measure, replay. {s1} Write. autoharness makes the obvious harness for every function it can, and runs them all. Read the table, then read what a green row doesn't cover: one instantiation, no shared arguments, bounded sizes, and a loop bound of twenty. {s2} Measure. Coverage shows which parts of the code any input reached. A pass says nothing about the rest. {s3} Replay. Concrete playback turns a counterexample into a test you can run and debug. {s4} One last thing. A contract like ratio's can also stand in for the function it describes, wherever that function is called, so the checker doesn't have to look inside it again. {s5} Write, measure, replay."
 }
];
