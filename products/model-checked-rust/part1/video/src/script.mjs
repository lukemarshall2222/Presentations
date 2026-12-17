// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Read the Verdict";
export const SLUG = "read-the-verdict";
export const CHAPTERS = ["Cold open","A proof harness","Running Kani","Reading a report","Four results","Cover properties","The summary","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "It passes its test",
  "vo": "Here's a small Rust function. round-up rounds x up to the next multiple of align: ten rounds up to sixteen, and sixteen stays sixteen. {s1} A test checks both cases, and it passes. Ship it? {s2} Look at what goes in, though. x can be any u-thirty-two, and so can align. That's over four billion values each, so about eighteen billion billion pairs. The test tried two. {s3} A test tries the inputs you think of. This video is about a tool that checks all of them."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Kani checks every input",
  "vo": "That tool is Kani. {s1} Below the test, write a proof harness. It looks like a test, but x and align come from kani any, which stands for every u-thirty-two at once. It calls round-up and asserts the result is at least x. {s2} Run kani on the file. Kani hands the harness, and the code it calls, to a checker called C-B-M-C. {s3} A few seconds later: verification failed. Three things can go wrong in that one line: an add that overflows, a subtract that overflows, and a divide by zero. {s4} Here's one input that does it: align equals zero. You wrote no check for any of these. Kani found all three, without running the code. {s5} This video is about reading what Kani tells you."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "A harness looks like a test",
  "vo": "Put the two side by side. On the left, a test, marked with the test attribute. On the right, a proof harness, marked with the kani proof attribute. Same shape: set up some inputs, call the code, assert something. {s1} The difference is where the inputs come from. The test picks two values of x. The harness takes x from kani any, so it covers every u-thirty-two there is. {s2} And just as cargo test finds and runs every test in a crate, Kani finds every harness, and checks it. {s3} A harness is a test whose inputs are every value."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "kani::any(): every value at once",
  "vo": "Look closer at kani any. {s1} It doesn't pick a number. The value it returns stands for every u-thirty-two at once, from zero up to the largest. {s2} Not a random value. Every value. {s3} If you've used property testing, this is the difference. A property test runs your code on a few hundred random inputs. Kani doesn't sample. {s4} In fact, it doesn't run the code at all. It turns the harness, and everything it calls, into one big logical question, and a solver inside C-B-M-C answers it. The answer is either: no input breaks it. Or: here's one that does."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "What gets checked",
  "vo": "So where did three failures come from, when the harness has just one assert? {s1} Kani adds a check of its own wherever Rust could panic. The plus can overflow. {s2} So can the minus. {s3} The divide can divide by zero, and it gets a few checks of its own. {s4} The multiply could overflow too, though here it never does. {s5} And then there's your assert. Seven checks in all. Three fail. The rest hold, including yours: whenever round-up returns at all, the result is at least x. {s6} So: arithmetic overflow, division by zero, an index out of bounds, an unwrap on None, and your own asserts. Each one becomes a check, and the harness passes only if every check does."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Fix it, then narrow it",
  "vo": "Here's a fixed version. It returns an Option: None if align is zero, or if the add would overflow. The harness asserts only when there's a result, and adds a second claim: r minus x is less than align. {s1} Run Kani again. Thirteen checks, none failed: verification successful. {s2} The new subtraction, r minus x, got an overflow check of its own, and it passed. {s3} There's another way to rule inputs out: kani assume. It keeps only the executions where its condition is true. Assume align is between one and seven, and the cloud of align values shrinks to seven. Only inputs that get past an assume are checked. {s4} One more limit: loops. Kani unrolls them up to a bound you can set, and it tells you when the bound wasn't enough."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "One file, or a whole package",
  "vo": "Kani installs as a cargo plugin, with two commands. {s1} Then there are two ways to run it. kani on a single file builds that file and checks every harness in it. Handy for small examples. {s2} For a real project, run cargo kani in the package. It works like cargo test: it builds the crate with its dependencies, and it finds every harness instead of every test. {s3} In this package it found two harnesses, both inside a module called verification, so their names carry the module path. Two verified, no failures."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Where harnesses live",
  "vo": "Where do harnesses go? Here's the package's lib dot R-S: round-up, a test module, and a module of harnesses. {s1} An ordinary cargo build has never heard of the kani crate. So the harness module sits behind C-F-G kani, the same way tests sit behind C-F-G test. In a normal build it simply isn't there. {s2} Under cargo kani, the kani C-F-G is set for your crate and its dependencies, and Kani injects its own kani crate, so kani any and the proof attribute resolve. The harnesses go to the checker. {s3} Build scripts and procedural macros get a different C-F-G, kani host, because they run while the crate is being built."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Two things that trip people up",
  "vo": "Two things trip people up. {s1} First: since Rust one point eighty, the compiler checks C-F-G names, and it has never heard of kani. So cargo build warns: unexpected C-F-G condition name, kani. {s2} The fix goes in Cargo dot toml. Tell the lint that kani is an expected C-F-G, and the warning goes away. {s3} Second: a harness inside a C-F-G test module. Plain cargo kani doesn't build in test mode, so it finds no harnesses at all. {s4} Add dash dash tests. Now it builds with C-F-G test set, finds the harness, and verifies it."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Flags, and their defaults",
  "vo": "A few flags work with both commands. {s1} dash dash harness checks one harness by name, instead of all of them. Here, only check align one runs. {s2} dash dash default unwind sets a loop bound for every harness. dash dash tests builds in test mode. And cargo kani dash dash help lists the rest. {s3} Any of these can also live in Cargo dot toml as a default, under package dot metadata dot kani dot flags, with the same name as on the command line. Then a plain cargo kani picks them up."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Anatomy of a check",
  "vo": "Now, reading what comes back. For each harness, Kani prints a list of results, one block per check, and every block has the same four lines. {s1} First, the check's number in this run, and its name: the function where the check sits, the kind of check, and a counter. This one lives in round-up, not in the harness. {s2} Then the status. That's the answer: here, failure. {s3} The description says what was checked: attempt to add with overflow. {s4} And the location: file, line and column. Of the four lines, the status is the one that matters."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Three levels of verdict",
  "vo": "Statuses roll up in three levels. {s1} At the bottom, the checks: seven here, and three of them failed. One failed check fails the harness. Its summary counts them, three of seven failed, and ends with the verdict: verification failed. {s2} After every harness has run, the last line counts harnesses: zero verified, one failure, one total. {s3} And as a shortcut, a failing harness lists its failed checks again, just before the verdict, with file and line. If you read nothing else, read those."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "Four results for a check",
  "vo": "A check's status is one of four. Success: the property holds. Failure: it doesn't. Unreachable: no execution ever reaches the check. And undetermined: Kani couldn't decide. {s1} Here's success. A loop adds one, two and three, and the harness asserts that the sum is six. It is: success. {s2} And here's failure. An array of three, and an assert that its length isn't three. Failure, as you'd expect. {s3} Those two say what you'd expect. The other two are why this video exists."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Pause: an assert behind an if",
  "vo": "Here's a harness. x is five, y is x plus two, and if x is greater than y, it asserts that x is less than eight. What status does Kani give that assert? {s1} <gap 4> {s2} Unreachable. Five is never greater than seven, so no execution ever gets inside the if. The assert was never tested. And the harness still passes: zero of two failed, one unreachable, verification successful. {s3} Kani tracks reachability for asserts, overflow, out-of-bounds indexing and division by zero, and an unreachable check counts as a pass."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "UNDETERMINED, and a twist",
  "vo": "The fourth status. This harness calls a function with one line of inline assembly. {s1} Kani can't model assembly. That line is a sealed box, and the build warns you up front: verification will fail if this construct is reachable. {s2} The assert after the call is undetermined. Kani can't say what x is any more. {s3} And here's the part that's easy to miss. Kani puts a check on the box itself, unsupported construct, and that check fails. So the whole harness fails, with a warning that unsupported code was reached. {s4} Kani won't guess. If it reaches code it can't model, the harness fails."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "Pause: a harness that asks too much",
  "vo": "Back to the broken round-up, with a narrower harness. Assume align is between one and seven. And assume x is less than a hundred, and greater than a thousand. round-up still has its overflow bug. So what's the verdict? {s1} <gap 4> {s2} Successful. The first assume narrows align to seven values. The second asks for an x below a hundred and above a thousand at the same time. No such x exists, so the cloud is empty, and no input gets through. Someone typed and where they meant or."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "Green, for broken code",
  "vo": "Here's the report. {s1} Five checks are unreachable: the add, the subtract, the divide, the multiply, and your own assert. {s2} Two more come from the checker itself, and they say success. Kani doesn't track whether those are reachable. {s3} Zero of seven failed, five unreachable, and the verdict is green, for a function we know is broken. {s4} Nothing reached the checks, so nothing failed. A passing harness only tells you about the inputs that got through."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "Two kinds of empty success",
  "vo": "So there are two ways to get a green verdict without testing anything. {s1} An unreachable check, behind a condition that's never true. {s2} And an over-constrained harness, whose assumes rule out every input. {s3} Both pass, and both test nothing. They show up in the summary as unreachable checks, so read that count. {s4} There's a better fix, though: ask Kani a different kind of question. Not, can this fail? But, can this happen?"
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "Can this happen?",
  "vo": "That's what kani cover is for. An assert asks whether any input breaks a condition. {s1} A cover asks whether any execution reaches this point with the condition true. Kani answers with an example, or a proof that there is none. {s2} A cover has its own results. Satisfied: Kani found an execution that gets there. Unsatisfiable: it proved that none can. Unreachable: the cover itself is never reached. And undetermined, as before. {s3} An unsatisfiable or unreachable cover can mean your harness isn't checking what you think it is."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "SATISFIED: here is one",
  "vo": "Here's a cover that's satisfied. Two arbitrary bytes. y is halved, then a loop subtracts the smaller from the larger until one of them is zero. Can x be twenty-four and y seventy-two, after more than two rounds? {s1} The kani unwind attribute on top unrolls the loop up to two hundred and fifty-six times, and Kani checks that's enough. {s2} Kani found a run that gets there. Here's one: x is two forty, and y is one forty-four, halved to seventy-two. Take away seventy-two three times, and x is twenty-four, with i at three. {s3} Satisfied. The unwinding check passes too, so the bound was enough. One of one cover properties satisfied."
 },
 {
  "id": "F21",
  "ch": 5,
  "ti": "Pause: one character from five bytes?",
  "vo": "Your turn. Five arbitrary bytes. If they're valid U-T-F eight, the cover asks: can that string be at most one character long? Satisfied, or unsatisfiable? {s1} <gap 4> {s2} Unsatisfiable. A U-T-F eight character is one to four bytes long. Five valid bytes can't fit in one character, so the string always has at least two. {s3} And that's not Kani saying it didn't find one. It's a proof that none exists, over every five-byte array. That one took a few minutes."
 },
 {
  "id": "F22",
  "ch": 5,
  "ti": "UNREACHABLE: a range that can't be drawn",
  "vo": "One more. Two non-empty ranges of i-thirty-two. {s1} If r two starts after r one ends, its start is out here, to the right. {s2} And if r two also ends before r one ends, it ends to the left of where it started. A non-empty range can't do that. {s3} So the cover is never reached: unreachable. And the verdict? Still successful. Zero of forty-nine failed. A cover that isn't satisfied doesn't fail the harness."
 },
 {
  "id": "F23",
  "ch": 5,
  "ti": "A cover as a guard",
  "vo": "That makes cover a guard against empty success. Take the over-constrained harness, and drop in a bare Kah-nee cover right after the call. {s1} It comes back unreachable, and the summary gains a second line: zero of one cover properties satisfied, one unreachable. The verdict is still green. {s2} Now fix the typo. Or, instead of and. Keep x under a million, and cover x greater than a thousand. {s3} Satisfied: one of one. The verdict stays green either way. The cover line is what tells you the harness reached anything."
 },
 {
  "id": "F24",
  "ch": 6,
  "ti": "Read the whole summary",
  "vo": "So, the habit to take away. Here's the summary from the U-T-F eight harness. {s1} Zero of four hundred and forty-eight failed. Nothing broke. {s2} Twenty-nine unreachable: checks nothing reached. Are any of them yours? {s3} Zero of one cover properties satisfied. Was that what you expected? Here, yes. {s4} And the verdict: successful. {s5} Three numbers, not one. The verdict tells you nothing failed; the other two tell you how much was really tested. Most of those checks are in the standard library's U-T-F eight code, which Kani checks too."
 },
 {
  "id": "F25",
  "ch": 6,
  "ti": "Shorter, and for machines",
  "vo": "The full report is long: a block for every check. {s1} Output format terse cuts it down to the summary: zero of thirteen failed, and the verdict, for each harness. {s2} For other tools, dash dash sarif writes a Sarif report, the format code-scanning tools read. Each failed check becomes one result, with its harness, its description, and the file, line and column. {s3} And Kani can export JSON: tool versions, configuration, and every harness's result. That one is unstable. It needs dash Z unstable options, and its format may change."
 },
 {
  "id": "F26",
  "ch": 7,
  "ti": "Recap",
  "vo": "So, reading the verdict. {s1} A harness is a test whose inputs are every value: the kani proof attribute and kani any, run with kani or cargo kani. {s2} Kani checks more than your asserts: overflow, division by zero, out-of-bounds indexing, panics. Each one is a check with a status. {s3} Green can be empty. Unreachable checks and over-constrained assumes test nothing, and undetermined means Kani couldn't model the code, so the harness fails. {s4} Ask, can this happen, with a cover, and read the cover line of the summary, because a cover never turns the verdict red. {s5} A harness can check four billion squared inputs in seconds. With loops, it needs a bound, and Kani tells you when the bound was too small. {s6} Write a harness, let every input be possible, and let Kani show you the one that breaks your code."
 }
];
