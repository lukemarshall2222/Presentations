// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Plus One, Proved";
export const SLUG = "plus-one-proved";
export const CHAPTERS = ["Cold open","What Creusot does","A new project","The contract","Compile and prove","One step at a time","When a proof fails","Existing projects","The editor","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "A test checks the inputs you thought of",
  "vo": "Here's a unit test. It calls add one with two, and checks that the answer is three. It passes. But it only tells you about the input two. What about zero, or minus seven, or a million? And what about the very largest number an i-sixty-four can hold? {s1} A contract says what the function does for every input at once. For every a below the maximum, the result is a plus one. {s2} If a tool can prove that, every allowed input is covered, including the ones you'd never think to test. The edge case isn't forgotten either: the contract fences it off on purpose. That tool, for Rust, is Creu-zoh."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: Plus One, Proved",
  "vo": "In this video we'll take one tiny function all the way to a proof. {s1} We'll make a new project, read its contract line by line, run the one command that proves it, and then break it on purpose, to see what a failing proof looks like and how to inspect it."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Rust in, goals out",
  "vo": "First, what Creu-zoh actually does. It compiles your Rust crate with its own compiler into Coma, a language designed for verification, from a platform called Why3. {s1} Why3 turns the Coma code into verification conditions: small logical goals, each saying that one thing in your code is right. {s2} A tool called Why3find hands those goals to automatic provers, Alt-Ergo, Z3, CVC5 and others, which try to prove them. {s3} You don't run any of these by hand. One command does the whole thing: cargo creu-zoh."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Getting the tools",
  "vo": "To install it, there are three routes. A script in the Creu-zoh repository sets up everything, including the provers. If you use Nix, you can get a shell with Creu-zoh in it, with no checkout at all. Or you can install each piece by hand. {s1} Whichever you choose, cargo creu-zoh version tells you what you've got: the Creu-zoh version, the nightly Rust toolchain it uses, and the versions of its tools."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "cargo creusot new",
  "vo": "Now a project. Run cargo creu-zoh new, with a name. {s1} You get a directory with that name, holding an ordinary Rust library, set up for Creu-zoh. Cargo dot toml depends on creu-zoh std, the library that provides contracts. why3find dot json holds settings for the provers: it's best left alone. There's a git ignore file. And source lib dot rs already contains an example function, with a contract. {s2} If you want a main file, a test suite, or a no std crate, there are flags for those too."
 },
 {
  "id": "F06",
  "ch": 3,
  "ti": "The example",
  "vo": "Here's the file you get. {s1} The first line imports Creu-zoh's prelude, which brings in the contract attributes. Without it, they won't compile. {s2} Then the contract, as two attributes on the function. Requires is the precondition: what every caller must promise before calling. {s3} Ensures is the postcondition: what the function promises back. In it, result means the value the function returns. {s4} And below that, the function itself, which is completely ordinary Rust: it returns a plus one."
 },
 {
  "id": "F07",
  "ch": 3,
  "ti": "The view operator",
  "vo": "Notice the little at signs. An i-sixty-four is a machine integer: sixty-four bits, with a ceiling at about nine quintillion. {s1} The at sign is Creu-zoh's view operator. It turns a Rust value into its mathematical meaning. For an i-sixty-four, a at is an Int: an ordinary whole number, with no ceiling at all. {s2} On the number line, x is always less than x plus one. For machine integers that isn't true, because at the top, adding one overflows. {s3} So contracts do their arithmetic on the number line, where it behaves the way you'd expect, and that's why both sides of the ensures are viewed with at."
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "Reading the contract",
  "vo": "Put together, the contract reads as one sentence. {s1} For every a that's below the maximum i-sixty-four, add one returns a value which, as a number, is a plus one. That's a claim about every possible input at once. {s2} And it costs nothing at run time. When you build normally, with cargo build or cargo test, the attributes simply disappear. They only exist when Creu-zoh compiles the crate."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Pause: why less-than?",
  "vo": "A quick question. The precondition says a is strictly less than the maximum. Why less than, and not less than or equal? <gap 4> {s1} Because when a equals the maximum, a plus one doesn't fit in an i-sixty-four. It would overflow: a panic in a debug build, a wrap-around in release. Strictly less than keeps a plus one in range, and that's exactly what the proof will need."
 },
 {
  "id": "F10",
  "ch": 4,
  "ti": "Compile, then prove",
  "vo": "In the project directory, run cargo creu-zoh. {s1} First it compiles the crate to Coma. {s2} Then it runs the provers on every goal. {s3} If that succeeds, you know that every function in the package meets its contract: for every argument that satisfies the precondition, the result satisfies the postcondition. Not for the inputs you tried. For all of them."
 },
 {
  "id": "F11",
  "ch": 4,
  "ti": "Two goals",
  "vo": "What does it actually have to prove, for add one? Two things. {s1} First, that a plus one doesn't overflow. Machine arithmetic in Rust can overflow, so every addition becomes a goal. This is where the precondition earns its keep: because a is less than the maximum, a plus one fits. {s2} Second, the ensures: that the returned value, viewed as a number, is a plus one. Both go through, and the function is verified."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "Where the files go",
  "vo": "The output lands in a folder called verif. Each function gets its own Coma file, named after the crate and the function. Next to it is a proof dot json file, recording the proofs that were found. {s1} The git ignore file that new created leaves out the Coma files, because they're rebuilt from your Rust on every run. {s2} But it doesn't leave out proof dot json. The proofs travel with your code, so the next run, yours or a colleague's, can start from them."
 },
 {
  "id": "F13",
  "ch": 5,
  "ti": "The two halves, separately",
  "vo": "The two halves can be run separately. Plain cargo creu-zoh does both. {s1} With only equals coma, it just compiles. That's quick, and it's a good way to check that your contracts are well-formed, that they typecheck, before you wait for any provers. {s2} With only equals prove, it skips compiling and just runs the provers. Be careful there: if you've changed your Rust since the last compile, the provers are working on out-of-date Coma."
 },
 {
  "id": "F14",
  "ch": 5,
  "ti": "Just one function",
  "vo": "In a real crate there are many functions, and so many Coma files. Proving all of them every time gets slow. {s1} You can name what you want: cargo creu-zoh add one runs the proof search just for that function. {s2} The argument can be a plain name, a pattern with a star, like everything in a module, or the full path to a Coma file under verif. You can give several at once."
 },
 {
  "id": "F15",
  "ch": 6,
  "ti": "Break it on purpose",
  "vo": "Let's break it, to see what failure looks like. Change the ensures to say the result is a plus two. The code still adds one, so the promise is now false. {s1} Run cargo creu-zoh, and this time it fails. {s2} Not everything failed, though. Each goal is proved or not on its own, so you can see exactly which one is stuck."
 },
 {
  "id": "F16",
  "ch": 6,
  "ti": "Pause: which goal still proves?",
  "vo": "So, which of the two goals still goes through? <gap 4> {s1} The overflow goal. The body still computes a plus one, and the precondition still says a is below the maximum, so the addition still fits. Only the promise about the result is wrong, so only the ensures goal fails."
 },
 {
  "id": "F17",
  "ch": 6,
  "ti": "Looking inside with -i",
  "vo": "To see why, add dash i. {s1} When a proof fails, this opens the Why3 IDE on that function. On the left is the tree of goals: proved ones get a green tick, unproved ones a question mark. Click the stuck goal, and the top right shows its task: what may be assumed, like the precondition, and what has to be shown. Here that's a plus one equals a plus two, which is plainly false. The bottom right shows messages from the provers. {s2} If everything proves, dash i doesn't open anything. It's only there for failures."
 },
 {
  "id": "F18",
  "ch": 6,
  "ti": "--ide-always and --replay",
  "vo": "Two more options. Dash dash ide always opens the IDE even when the proof succeeds, handy for looking around. It needs to pick out exactly one Coma file, so name one function. {s1} And when you know a proof will fail and you're working on it, searching from scratch after every change is slow. Dash dash replay skips the search. It just re-checks the proofs saved in proof dot json, without looking for new ones, and without updating the file."
 },
 {
  "id": "F19",
  "ch": 7,
  "ti": "An existing project",
  "vo": "You don't have to start from scratch. In a crate you already have, run cargo creu-zoh init. {s1} It adds creu-zoh std to your dependencies, and creates why3find dot json and a git ignore file if they're missing. Your source files are left alone. {s2} So the one thing to add yourself is the prelude import, at the top of any file where you write contracts. {s3} You may also meet an older workflow, in projects that keep why3 session files: cargo creu-zoh why3 ide, with a file. That just opens the IDE on whatever Coma is there, without recompiling, so with current Creu-zoh, dash i is the better choice."
 },
 {
  "id": "F20",
  "ch": 8,
  "ti": "Contracts in the editor",
  "vo": "Last, the editor. Rust analyzer can check your contracts as you work, with two settings. {s1} The first replaces the check that runs on save with Creu-zoh's compiler, in only coma mode, so contracts get typechecked too. The second sets the environment so the editor sees the crate the way Creu-zoh does: Creu-zoh's nightly toolchain, and the creu-zoh config flag. The nightly in the example will differ from yours: cargo creu-zoh version tells you which one. {s2} With that in place, a typo in a contract is underlined as soon as you save. {s3} Two caveats: the toolchain setting assumes rustup, so it doesn't work under Nix, and you'll want this only in projects that use Creu-zoh."
 },
 {
  "id": "F21",
  "ch": 9,
  "ti": "The loop",
  "vo": "So that's the whole loop. Write a contract above a function. {s1} Run cargo creu-zoh. {s2} If you get a tick, you're done. If not, add dash i, and look at the goal that's stuck. {s3} Then fix whichever is wrong, the code or the contract, and go round again."
 },
 {
  "id": "F22",
  "ch": 9,
  "ti": "What a tick means",
  "vo": "And when you do get the tick, remember what it means. {s1} Not that add one worked on the inputs you tried, but that for every a the precondition allows, it returns a plus one. Every input, not a sample. {s2} Plus one, proved."
 }
];
