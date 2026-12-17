// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Pause and Try";
export const SLUG = "pause-and-try";
export const CHAPTERS = ["Intro","Problem 1: Dropping parentheses","Problem 2: A renaming that needs a detour","Problem 3: Four substitutions","Problem 4: Every path from U","Problem 5: S and K","Problem 6: The successor","Problem 7: Testing for zero","Problem 8: Loops with no answer","Problem 9: Strong normalisation splits","Problem 10: Turing's fixed point","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "How this works",
  "vo": "Ten problems on the untyped lambda calculus. {strip} For each one, I'll read the question, then give you four seconds of quiet. {ring} That's your cue to pause the video and work it out. Then we'll go through it together."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "The toolkit",
  "vo": "Here's everything we'll need. {r1} How terms are written: application groups to the left, and a lambda reaches as far right as it can. {r2} How to rename a variable, without clashing with another name. {r3} How to substitute, without capturing anything. {r4} The beta rule: a function applied to an argument steps to its body, with the argument put in. {r5} And what counts as an answer: a normal form, with no redex left. By Church–Rosser, beta-equal terms always reduce to a common term."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Q: drop the parentheses",
  "vo": "Problem one. Here are two terms with every parenthesis written in. Remove as many as the conventions allow, and merge the lambdas. {pause} Pause the video and try it. <gap 4>"
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "W: drop the parentheses",
  "vo": "Start with a. {a} The outer parentheses go. x z, then y, groups to the left on its own, so those go too. But x x is an argument, so it keeps its brackets. {b1} In b, x y z needs no brackets, but z applied to it does. {b2} The three lambdas merge into one. And the brackets around the whole function stay, or its body would swallow the argument. {t} In plain words: a parenthesis can go only if the conventions would put it back."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "Q: a renaming with a clash",
  "vo": "Problem two. Using the renaming rule, show these two terms are alpha-equivalent, even though z is already used as a binder inside the first one. {pause} Your turn. <gap 4>"
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "W: go around the clash",
  "vo": "Renaming x to z directly is not allowed: the new name can't already be a binder inside. So go around. {s1} First, rename the inner z to a fresh u. It binds nothing, so that's safe. {s2} The rule lets us do that inside the bigger term. {s3} Now nothing is in the way, so rename x to z. {s4} Then rename u back to z. {s5} Chain the steps together, and you're done. {t} In plain words: when a name is in the way, move it, do the rename, and move it back."
 },
 {
  "id": "F07",
  "ch": 3,
  "ti": "Q: four substitutions",
  "vo": "Problem three. Work out these four substitutions. Watch for variables that could get captured. {pause} Try it. <gap 4>"
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "W: substitutions (a) and (b)",
  "vo": "In a, the term going in has a free x, and the outer lambda x would capture it. {ren} So rename that binder to v first. {res} Then only the first y is free, so only it gets replaced. The y inside is bound, and stays put. {b} In b, the x becomes y, then every y becomes z: z z z."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "W: substitutions (c) and (d)",
  "vo": "In c, the x is bound, so the first substitution changes nothing. {c2} The second one replaces the free y with z. {d} In d, the y in y z would be captured by the lambda y. {d2} So rename the binder to u, then substitute. {t} In plain words: substitute only free variables, and rename any lambda that would capture one."
 },
 {
  "id": "F10",
  "ch": 4,
  "ti": "Q: every path from U",
  "vo": "Problem four. Find every redex in U. Then find all the ways to reduce it, and its normal form. {pause} Try it. <gap 4>"
 },
 {
  "id": "F11",
  "ch": 4,
  "ti": "W: three paths, one answer",
  "vo": "Here's U. {glow} There are two redexes: the whole term, and the argument inside it. {first} Contract the outside first, and the argument is copied twice. Contract the inside first, and you get lambda z, z x z, applied to x x. {split} The copied version can finish in two orders: left copy first, or right copy first. {meet} Three paths, one answer: x x x, applied to x x. {t} In plain words: the order changes the amount of work, not the answer."
 },
 {
  "id": "F12",
  "ch": 5,
  "ti": "Q: S and K",
  "vo": "Problem five. Here are two famous combinators, K and S. Check what each one does with its arguments, then use that to prove the other three facts. {pause} Try it. <gap 4>"
 },
 {
  "id": "F13",
  "ch": 5,
  "ti": "W: what K and S do",
  "vo": "K takes two arguments, and keeps the first. {s} S takes three, and hands the third one to both of the others. {chips} Those two facts are our shortcuts from here on. {b} S K K only has two arguments, so S fires partway. {b2} Then the K shortcut finishes the inside. What's left is the identity."
 },
 {
  "id": "F14",
  "ch": 5,
  "ti": "W: B composes; both sides meet at K",
  "vo": "For B, write it out. {c1} Fire S, then K. {c2} Fire S again, then K. B is composition: apply V, then U. {dl} For d, reduce the left side: S, then S again, then K. {dr} The right side takes one S, then a K. {meet} Both end at K, so they're beta-equal. {t} In plain words: once you know what S and K do, everything else is bookkeeping."
 },
 {
  "id": "F15",
  "ch": 6,
  "ti": "Q: the successor",
  "vo": "Problem six. Numbers can be written as functions: n means, apply f to x, n times. Show that successor of zero is one, and successor of one is two. {pause} Try it. <gap 4>"
 },
 {
  "id": "F16",
  "ch": 6,
  "ti": "W: one more f",
  "vo": "Successor lets m do its applications on the inside, then adds one more f on the outside. {a} Zero's inside collapses to x, leaving f of x. That's one. {b} One's inside collapses to f of x, leaving f of f of x. That's two. {t} In plain words: successor runs the number, then adds one more f."
 },
 {
  "id": "F17",
  "ch": 7,
  "ti": "Q: testing for zero",
  "vo": "Problem seven. Show that is-zero of zero gives true, and is-zero of any bigger number gives false. {pause} Try it. <gap 4>"
 },
 {
  "id": "F18",
  "ch": 7,
  "ti": "W: one F is enough",
  "vo": "Call the function that ignores its input and returns false, F. {a} Zero applies F no times, so the starting value, true, comes straight back. {b} Any bigger number applies F to true, at least once. {outer} So there's always an F on the outside. {false} And that F throws away whatever it's given, and returns false. {t} In plain words: one F is enough to turn anything into false."
 },
 {
  "id": "F19",
  "ch": 8,
  "ti": "Q: loops with no answer",
  "vo": "Problem eight. Omega and delta-delta never reduce to a normal form. Prove something stronger: neither one is even beta-equal to a normal form. {pause} Try it. <gap 4>"
 },
 {
  "id": "F20",
  "ch": 8,
  "ti": "W: the bridge",
  "vo": "Being beta-equal allows steps backwards, as well as forwards. {cr} But Church–Rosser gives a common reduct. {nf} And a normal form can only reduce to itself, so that reduct is the normal form. {so} So if a term is beta-equal to a normal form, it reduces to it."
 },
 {
  "id": "F21",
  "ch": 8,
  "ti": "W: what the loopers reduce to",
  "vo": "So we only have to check what each term reduces to. Omega has one redex, {om} and it gives back omega. Nothing else. {dd} Delta-delta only ever grows, by one more delta each step, {dd2} and every one of those still has a redex. {t} In plain words: if it's equal to an answer, it reduces to that answer, and these two never do."
 },
 {
  "id": "F22",
  "ch": 9,
  "ti": "Q: strong normalisation splits",
  "vo": "Problem nine. Prove that if M applied to N can't reduce forever, then neither M nor N can on its own. {pause} Try it. <gap 4>"
 },
 {
  "id": "F23",
  "ch": 9,
  "ti": "W: carry the other part along",
  "vo": "Turn it around. Suppose M could reduce forever. {mn} Then M applied to N could too: just keep working on the M part. {n} The same goes for N. {so} So if M N can't run forever, neither can its parts. {conv} The reverse isn't true: two harmless halves can make omega. {t} In plain words: a term that can't run forever can't contain a part that can."
 },
 {
  "id": "F24",
  "ch": 10,
  "ti": "Q: Turing's fixed point",
  "vo": "Last one, problem ten. Show that Z M reduces to M, applied to Z M, for any term M. That makes Z M a fixed point of M. {pause} Try it. <gap 4>"
 },
 {
  "id": "F25",
  "ch": 10,
  "ti": "W: Z makes a copy of itself",
  "vo": "Unfold the definitions. {z} U gets a copy of itself as z, and rebuilds U U inside. {x} Then M goes in for x. {zm} And U U is Z. So Z M has become M, applied to Z M. {curry} This is Turing's fixed-point combinator. Unlike Curry's, it reduces straight to the unfolded form. {t} In plain words: self-application lets a term make a copy of itself."
 },
 {
  "id": "F26",
  "ch": 11,
  "ti": "Ten answers",
  "vo": "That's all ten. {back} If one tripped you up, go back to its four seconds, and try it again before watching the answer. {title} Pause, and try."
 }
];
