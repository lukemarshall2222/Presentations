// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Taken on Trust";
export const SLUG = "taken-on-trust";
export const CHAPTERS = ["Cold open","What it does","Where it can go","How a lie spreads","Narrower trust","Keeping it small","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Something you can't prove",
  "vo": "Here's a function that calls into another crate, one that was never compiled with Creu-zoh, and has no contract. Creu-zoh can't see what oracle does, so it gives it the one contract that's always safe: a precondition of false. {s1} It warns you, and the call becomes a goal that no prover can ever meet. {s2} Sooner or later, every verified program reaches code like this. A library with no contracts. Something Creu-zoh can't model, like starting a thread. Or a proof that's simply too hard, for now. For all of these, there's one way through."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: Taken on Trust",
  "vo": "That way is an attribute called trusted. {s1} We'll see what it does, how a false trusted contract spreads into proofs that look perfectly fine, the narrower kinds of trust, and how to keep the trusted part of a program small."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "One attribute",
  "vo": "Put hash trusted on a function, and Creu-zoh stops checking it. {s1} No goals are made for its body at all. Here it calls some oracle with no contract, and that's fine, because nobody looks inside. {s2} But the contract stays. Wherever the function is called, Creu-zoh takes its ensures as given: the result is forty-two, no proof needed. {s3} Callers still have to meet its requires, if it has any, and in return they get its ensures for free. In short: don't check this function, but believe its contract."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "What the provers see",
  "vo": "Here's what that looks like in the Coma Creu-zoh generates, for a trusted function called lie, inside the module of a function that calls it. {s1} The body is gone. In its place is any: the function may return anything at all, {s2} as long as the result meets the ensures: here, that it equals ten. {s3} And lie gets no module of its own. Every checked function gets one, full of goals. A trusted function has none."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "Functions, and whole modules",
  "vo": "Trusted can go on any function or method. {s1} It can also go on a whole module, and then everything inside it is trusted, nested modules included. The same goes for closures inside a trusted function. {s2} That's convenient, and also easy to overlook: one line at the top of a module can switch off checking for a whole file."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Logic functions: an axiom",
  "vo": "Logic functions, the ones that exist only in specifications, can be trusted too. This one comes from Creu-zoh's own library. It gives the view of a Duration: its length in nanoseconds, as a mathematical integer. The body is dead, a placeholder: there's nothing to compute it from. {s1} Normally, a logic function's ensures is proved once, in its own module, and then handed to every proof that uses the function, as a fact. {s2} Trusted skips the proof, but keeps the fact. The ensures becomes an axiom: here, that a duration is never negative, and never longer than the longest one Rust can hold."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "One assertion",
  "vo": "The smallest thing you can trust is a single assertion. An ordinary proof assert is a goal: the provers have to show it holds, and after that, it's a fact. {s1} Marked trusted, it's only a fact. Nobody checks it. {s2} This little function, from Creu-zoh's own tests, puts that to work. Whatever boolean you pass in, it promises it's true. A caller can assume anything at all, which is exactly why something like this belongs in a test, and not in real code."
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "A lie",
  "vo": "Now, the danger. This trusted function promises to return ten, and returns five. {s1} Creu-zoh doesn't look, so it doesn't notice. {s2} Below it is an ordinary function, not trusted, that promises ten and just calls lie. Its proof goes through, because it believed the promise. {s3} Run it, and it returns five. The proof was right, given its assumption. The assumption was false. This exact pair is in Creu-zoh's own test suite, among the tests that are expected to succeed."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Pause: what follows from false?",
  "vo": "So here's a question. A trusted function promises ensures false. After calling it, what can the caller prove? <gap 4> {s1} Anything at all. After the call, the provers may assume false, and from false, every goal follows. In the same test file, a function called innocent victim calls two of these, then proves that it returns ten, while actually returning five."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Lies in logic reach further",
  "vo": "There's a difference in reach. A false promise on a trusted program function poisons the code after each call to it. {s1} A false ensures on a trusted logic function is an axiom. Any proof that mentions that function gets it, wherever it is, even when the proof is about something else entirely. {s2} So trusted logic functions deserve the closest reading of all."
 },
 {
  "id": "F11",
  "ch": 4,
  "ti": "Trusted traits",
  "vo": "Traits can be trusted too. Saying that a type is safe to send to another thread is a claim Creu-zoh can't check. So an impl of Send is rejected, unless it's marked trusted. {s1} Here the impl sits in a trusted module, and that's accepted. {s2} The same goes for Sync, and for any trait you mark trusted yourself: every impl of it must be trusted. The other way round is an error too: a trusted impl of an ordinary trait."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "Trusting one thing",
  "vo": "Plain trusted switches off everything. There are narrower forms that trust just one property. {s1} Trusted terminates says: believe that this function terminates. Creu-zoh skips its termination check, and lets functions that must terminate, the ones marked check terminates, call it anyway. Rose, here, walks a tree recursively with no variant, so its termination can't be checked. {s2} There's a matching form for ghost code, and one about the type parameters of recursive types. None of them is allowed on logic functions."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "Pause: still checked?",
  "vo": "A question. Rose is marked trusted terminates, and promises to return zero. Is that promise still checked? <gap 4> {s1} Yes. Trusted terminates takes only termination on trust. Rose isn't a trusted item, so it gets its own module and its own goals, and the ensures is one of them."
 },
 {
  "id": "F14",
  "ch": 5,
  "ti": "Find every one",
  "vo": "So how do you keep trust under control? First, know where it is. Creu-zoh has a lint for exactly this, called trusted code. It's off by default. Deny it at the top of your crate, {s1} and every trusted attribute becomes an error, with its location. {s2} Where you really mean it, allow the lint on that one item. Now every trusted thing in the crate is listed, and each one is a choice someone made on purpose."
 },
 {
  "id": "F15",
  "ch": 5,
  "ti": "Thin, and tested",
  "vo": "Second, keep each trusted piece thin. Creu-zoh's own library does this. Its version of thread spawn is trusted, but the body is a single line around the standard one, and the contract does the real work. There's little to read, and little to get wrong. {s1} Third, test it. A trusted function is still ordinary Rust, so a unit test can check its promise. This one catches lie straight away. {s2} And remember that your proofs rest on the library's trusted parts, as well as your own."
 },
 {
  "id": "F16",
  "ch": 6,
  "ti": "What a tick means",
  "vo": "So a green tick always comes with a condition. It says: if everything trusted is right, then the rest is right. {s1} Keep the trusted part small, list it with the lint, test it, and read it twice. {s2} Taken on trust, but only where you chose."
 }
];
