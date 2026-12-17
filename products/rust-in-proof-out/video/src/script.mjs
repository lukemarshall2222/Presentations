// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Rust In, Proof Out";
export const SLUG = "rust-in-proof-out";
export const CHAPTERS = ["Cold open","What Aeneas does","What you need","Step 1: Rust to LLBC","Step 2: LLBC to Lean","Step 3: a Lean project","Step 4: the first spec","Steps 5 and 6: prove, then build","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "A promise about a Rust function",
  "vo": "Here's a tiny Rust function. It adds two unsigned thirty-two-bit numbers. {s1} And here's a promise about it: if the sum fits in a u-thirty-two, it returns the sum, and it never panics. {s2} Tests can check that promise on a handful of inputs. But there are more than eighteen quintillion pairs of inputs, and the tests only ever see a few. {s3} A proof covers every one of them. This video shows how to get one, for real Rust code, with a tool called Aeneas: from your crate, to a first checked proof."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title and road map",
  "vo": "Rust In, Proof Out. Getting there takes six steps. {s1} First, a tool called Charon turns your Rust crate into an intermediate form, and Aeneas turns that into Lean code. {s2} Then you wrap that code in a Lean project. {s3} And then you state what a function does, you prove it, and you build the whole thing to confirm it. But before the steps, a minute on what Aeneas actually does."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "A pipeline",
  "vo": "Aeneas is a pipeline. Your Rust code goes in at one end. {s1} Charon, a plugin for the Rust compiler, reads your crate and writes it out as L-L-B-C, short for Low-Level Borrow Calculus: your program, with every borrow made explicit. {s2} Then Aeneas reads the L-L-B-C and writes pure functional code. It can target several proof assistants, but Lean is the most mature. {s3} And you stand at the end, writing down what each function should do, and proving that it does."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "References become values",
  "vo": "Why can Rust be turned into pure code at all? Take a function that adds one through a mutable reference. {s1} In Lean, it becomes a function that takes x as a plain value, and gives back the new value. {s2} The reference is gone. What came in by reference goes in as a value, and the change comes back out as the result. {s3} This works because Rust's borrow checker lets only one place change x at a time. So there's no heap to model, and no pointers to reason about. The proof only ever sees values."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Result: ok or fail",
  "vo": "There's one more thing the translation has to capture: Rust programs can go wrong at run time. {s1} So every translated function returns a Result. Ok v means it worked, with the value v. Fail means something went wrong: a panic, an overflow, an index out of bounds, a division by zero. {s2} Integers are checked too. A u-thirty-two becomes a U-thirty-two, which holds a number from zero up to U-thirty-two dot max, a little over four billion. Dot val gives you the plain number inside. And an addition that would go past the maximum doesn't wrap around. It fails."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Pause: four billion plus half a billion",
  "vo": "So here's one to try. What does add-overflow give for four billion, and five hundred million? <gap 4> {s1} It fails. The true sum is four and a half billion, and that's more than U-thirty-two dot max, which is about four point three billion. So the addition fails, and the whole function fails with it."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Four tools",
  "vo": "To follow along, you need four tools. {s1} Lean, at exactly the version that Aeneas is built against. {s2} Charon, which reads Rust. {s3} Aeneas itself, which writes Lean. {s4} And, if an AI agent is doing the proof work, an M-C-P server called lean-L-S-P-M-C-P. It gives the agent the same live feedback that a person gets from the Lean editor plugin."
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "Step 1: charon cargo",
  "vo": "Step one: Rust to L-L-B-C. Go to the root of your crate, where Cargo dot toml lives, and run Charon. {s1} Charon cargo builds your crate the usual way, with Charon riding along inside the compiler. {s2} The aeneas preset picks the settings that Aeneas expects. {s3} And dest-file says where to write the result. {s4} Out comes one file, my-crate dot L-L-B-C: your whole crate, as data, ready for Aeneas."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Three Charon flags",
  "vo": "Three Charon flags come up often. {s1} Exclude leaves an item out entirely: debug formatting, for example, which a proof never needs. {s2} Opaque keeps an item's name and type, but not its body. Callers can still use it, and you describe what it does yourself. {s3} And translate-all-methods brings along every method of every trait implementation, so none is left out."
 },
 {
  "id": "F10",
  "ch": 4,
  "ti": "Step 2: aeneas",
  "vo": "Step two: L-L-B-C to Lean. One aeneas command does it. {s1} Backend lean says which language to write. {s2} Dest and subdir say where: here, proofs, slash My Crate, slash Code. {s3} Split-files puts the types, the functions, and the templates in separate files, instead of one big file. {s4} And namespace puts every name under My Crate, so none of them clash with yours."
 },
 {
  "id": "F11",
  "ch": 4,
  "ti": "What lands in Code/",
  "vo": "Here's what lands in that folder. {s1} Types dot lean holds your Rust structs and enums, as Lean types. Funs dot lean holds your functions, each one returning a Result. {s2} And two template files hold stubs: one for each type or function that Aeneas couldn't translate, like a call into C, or the insides of the standard library. Those are yours to finish. {s3} Without split-files, all of this would come out as a single file."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "The function, translated",
  "vo": "And here's the function from the start, translated. {s1} The Rust on top, the Lean underneath. Same name, same arguments. {s2} Each u-thirty-two becomes a U-thirty-two. {s3} But the return type has changed: it's now Result U-thirty-two. The Lean version says out loud what the Rust left unsaid: this addition might fail."
 },
 {
  "id": "F13",
  "ch": 5,
  "ti": "Step 3: the project folder",
  "vo": "Step three: a Lean project around the code. It lives in the proofs folder. {s1} At the top: a lakefile, which says how to build; a lean-toolchain file, which says which Lean to use; and My Crate dot lean, which imports everything. {s2} Inside My Crate, the Code folder holds what Aeneas generated. {s3} And two folders hold your own work: Spec, for plain specifications, and Properties, for your proofs."
 },
 {
  "id": "F14",
  "ch": 5,
  "ti": "Toolchain and lakefile",
  "vo": "Two of those files need care. {s1} The lean-toolchain file is copied straight from Aeneas. Lean libraries are compiled for one exact Lean version, so your project has to use the same one as the Aeneas library. {s2} And the lakefile requires Aeneas, from its folder on your disk. {s3} That one line brings in everything the generated code needs: U-thirty-two, Result, and the tactics you'll prove with."
 },
 {
  "id": "F15",
  "ch": 5,
  "ti": "Templates: copy, then fill in",
  "vo": "Now the templates. {s1} Copy each one to the same name, without underscore Template. {s2} Here's why. Every time you run Aeneas again, it writes the template files from scratch. But it never touches your copies. {s3} So in your copies, you fill in the stubs: a model of each thing Aeneas couldn't translate, saying what it does."
 },
 {
  "id": "F16",
  "ch": 5,
  "ti": "Build once, before proving",
  "vo": "Before you prove anything, build once. {s1} In the proofs folder, run lake build. If it succeeds, the generated code compiles against Aeneas, and your setup is right. {s2} And every dependency is now compiled, so the editor can answer quickly from here on. The long build happens once, now, and not in the middle of a proof."
 },
 {
  "id": "F17",
  "ch": 6,
  "ti": "Step 4: the proof file",
  "vo": "Step four: the first spec. It goes in a file under Properties. {s1} Import Aeneas brings in its definitions and tactics. {s2} Import My Crate dot Code dot Funs brings in your translated code. {s3} And open My Crate lets you write add-overflow, instead of My Crate dot add-overflow. {s4} Older examples also have a line here: hash setup aeneas simps. It's deprecated now. It still works, but it prints a warning, so leave it out."
 },
 {
  "id": "F18",
  "ch": 6,
  "ti": "The spec, part by part",
  "vo": "Here is the spec itself. It reads left to right, like a sentence. {s1} The theorem's name: add-overflow-spec. {s2} For any two U-thirty-two values, a and b... {s3} if a dot val plus b dot val is at most U-thirty-two dot max, in other words, if the sum fits... {s4} then add-overflow of a and b succeeds, with a result c, and c's value is a plus b."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "Reading the brackets, and the bound",
  "vo": "That last part uses special brackets. {s1} f, then brackets around x arrow P of x, means: f succeeds, with some value x, and P holds of x. So the claim also says that the function doesn't fail. {s2} And notice the bound is at most, not less than. A sum of exactly U-thirty-two dot max still fits, so at most is exactly the right condition. A theorem with less than would still be true, but weaker: it would say nothing about that one case."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "Pause: could you drop h?",
  "vo": "Here's a question. Could you drop the hypothesis h, and prove that add-overflow always succeeds? <gap 4> {s1} No. Take a and b both equal to U-thirty-two dot max. Their sum doesn't fit, so the addition fails, and there's no result c at all. The claim is false for those inputs, and false things can't be proved. The hypothesis isn't decoration. It's exactly the condition under which the function works."
 },
 {
  "id": "F21",
  "ch": 6,
  "ti": "The proof: unfold, step",
  "vo": "Now the proof. Two lines. {s1} Unfold add-overflow replaces the name with its body, so the goal is about a plus b directly. {s2} Then step. It looks up the spec that Aeneas already has for adding two U-thirty-two values, checks the overflow condition using h, and the goal is closed. No goals left: the theorem is proved."
 },
 {
  "id": "F22",
  "ch": 6,
  "ti": "@[step]: specs that compose",
  "vo": "One more thing about that first line: the step attribute. {s1} It files the theorem away, in a list that the step tactic searches. {s2} So when another function calls add-overflow, step finds this spec, and the caller's proof uses it, without looking inside add-overflow again. {s3} Proofs build up from the bottom: prove the small functions once, and every caller gets them for free."
 },
 {
  "id": "F23",
  "ch": 7,
  "ti": "Step 5: prove with fast feedback",
  "vo": "Step five is the proving itself, and it should be quick. {s1} In the editor, Lean shows you the current goal and any errors as you type, in well under a second. Change a line, look, change it again. {s2} An AI agent gets the same loop through lean-L-S-P-M-C-P. lean-goal shows the goal, lean-diagnostic-messages shows the errors, and lean-multi-attempt tries several tactics at once. {s3} What you shouldn't do is run a full build after every change. That can take minutes, and it doesn't show you the goal."
 },
 {
  "id": "F24",
  "ch": 7,
  "ti": "Done means zero and zero",
  "vo": "So when is a proof done? {s1} When there are zero errors, and zero sorry. Sorry is Lean's placeholder for a proof you haven't written yet. {s2} And that counts everything your proof relies on. A template stub you never filled in is a hole too, even if your own file is clean. {s3} Step six: one last lake build of the whole project, to confirm that it all fits together."
 },
 {
  "id": "F25",
  "ch": 7,
  "ti": "The checklist",
  "vo": "Here's the whole route, as a checklist. {s1} Charon writes the L-L-B-C file without errors, and Aeneas writes Types and Funs. {s2} The templates are copied and filled in, and the toolchain matches Aeneas. {s3} The lakefile requires Aeneas, and lake build succeeds. {s4} The first step theorem checks. And, for an agent, the lean-L-S-P-M-C-P tools can open and query your files."
 },
 {
  "id": "F26",
  "ch": 8,
  "ti": "Rust in, proof out",
  "vo": "So that's the route. Charon turns Rust into L-L-B-C. Aeneas turns L-L-B-C into Lean. A Lean project, pinned to the same Lean, holds it. You state what a function does, and step proves it, until there are no errors and no sorry. {s1} And what you get is a checked fact about the real Rust function, for every input there is, and a spec the next proof up can reuse. {s2} Rust in, proof out."
 }
];
