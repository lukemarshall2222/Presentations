// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Pause and Type";
export const SLUG = "pause-and-type";
export const CHAPTERS = ["Intro","Can these be typed?","Types for K and S","Annotate it, or show you can't","One derivation, three readings","Check two judgements","Build an inhabitant","Inhabit it with what you're given","Thinning: two cases","Uniqueness of Types","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "How this works",
  "vo": "Nine problems on the simply typed lambda calculus. {strip} For each one, I'll read the question, then give you four seconds of quiet. {ring} That's your cue to pause the video and work it out. Then we'll go through it together."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "The toolkit, part 1: types and the three rules",
  "vo": "Here's what we'll need. {r1} Types are letters and arrows. Arrows group to the right, while application groups to the left. {r2} A judgement says that, in a context, a term has a type. {r3} Then there are three rules, one for each kind of term. A variable takes its type from the context. {r4} An application needs the argument to fit the function's input. {r5} And a lambda takes a declaration out of the context, and turns it into an arrow."
 },
 {
  "id": "F03",
  "ch": 0,
  "ti": "The toolkit, part 2: writing it down",
  "vo": "Next, how to write it all down. {flags} Derivations go in flag format. Each assumption is a flag, and its pole shows where it may be used. In the shortened form, we leave out the lines that only look up a variable. {legal} A term with a type in some context is called legal, and a term of a type is an inhabitant of that type. {ind} And to prove something about every derivation, take the last rule used. Assume it's already true for that rule's premisses, and show it for the conclusion."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Q: can these be typed?",
  "vo": "Problem one. Here are five little terms, with no types written in. For each one, find types for x and y that make it work, or show that none can. {pause} Pause the video and try it. <gap 4>"
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "W: (a), (b), (c)",
  "vo": "In a, x is applied to x itself. So x needs an arrow type, and it also has to be that arrow's input. {a} No type is its own input, so a has no type. {b} In b, x takes y, and the result takes y again. So x takes two alphas: it's alpha to alpha to beta, and the whole term is a beta. {c} In c, x takes y, and then the result takes x. {c2} So x's own type would have to appear inside itself, as its second input. That's impossible, so c has no type either."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "W: (d), (e)",
  "vo": "In d, x is used twice: on y, and on x of y. {d} Both inputs must match its output, so x is alpha to alpha, and the term is an alpha. {e} In e, y takes x, and gives back something x can take. {e2} So y has type alpha-to-beta, to alpha, and the term is a beta. Three of the five can be typed. {t} In plain words: the two that fail, fail for one reason. Some variable's type would have to contain itself."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Q: types for K and S",
  "vo": "Problem two. Here are two famous terms: K, which keeps its first argument, and S, which shares its third argument with the other two. Find a type for each. {pause} Your turn. <gap 4>"
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "W: K, then S from the inside out",
  "vo": "Start with K. {k} K takes an alpha and a beta, and gives back the alpha. So K is alpha to beta to alpha. {s} For S, start with z, as an alpha. y takes z, so y is alpha to beta. And x takes z, and then y of z, so x is alpha to beta to gamma. {lines} Now the body checks: x z, then y z, then the whole application, which is a gamma. Close the three lambdas, one at a time. {ans} And that's the type of S. {t} In plain words: work outward from the innermost variable, and every other type is forced."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Q: annotate it, or show you can't",
  "vo": "Problem three. These two terms differ in just one letter. For each one, add a type to every bound variable so that the term has a type, or show that no choice works. {pause} Try it. <gap 4>"
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "W: one letter makes the difference",
  "vo": "In a, the inner lambda just returns y. So if y is a beta, and z a gamma, it's a gamma-to-beta. {x} x takes that, and then y, and gives some delta. {ans} Write those types in, and that's a full annotation. {b} In b, the inner lambda returns x itself, and x is applied to it. {snap} So the type of x would have to contain the type of x. Just like in problem one, that's impossible. {t} In plain words: swapping one letter turns a legal term into one with no type at all."
 },
 {
  "id": "F11",
  "ch": 4,
  "ti": "Q: composition, logic, and a typed term",
  "vo": "Problem four comes in three versions. In maths: show that composing two functions gives a function. In logic: prove that implication chains. And in lambda arrow: find a context where this term has a type. Then say what the three have in common. {pause} Your turn. <gap 4>"
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "W: maths and logic",
  "vo": "Start with the maths. {m} Take any x in A. f sends it into B, and g sends that into C. {m2} Since x was arbitrary, g after f is a function from A to C. {l} In logic, assume A implies B, B implies C, and A. Two uses of modus ponens give B, and then C. {l2} Now close the three assumptions one at a time, from the inside out."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "W: the typed term, and what the three share",
  "vo": "In lambda arrow, x and y are free, so give them matching types. {c} Say x is alpha to beta, and y is beta to gamma. Under a flag for z, two applications give a gamma, and the lambda closes it into alpha to gamma. {d} Now line up the three. An arbitrary element, an assumption, and a flag are the same move. Applying a function, modus ponens, and the application rule are the same move. And so are the three ways of closing. {d2} The logic version just closes two more assumptions: the ones the other two kept as given. {t} In plain words: composing functions, chaining implications, and typing y of x z are one derivation, read three ways."
 },
 {
  "id": "F14",
  "ch": 5,
  "ti": "Q: check two judgements",
  "vo": "Problem five. Here's a context with three variables, and two judgements to check. Give a derivation for each one. {pause} Try it. <gap 4>"
 },
 {
  "id": "F15",
  "ch": 5,
  "ti": "W: (a), line by line",
  "vo": "The context gives three flags. {uv} For a, raise two more, for u and v. {app} y takes v, and gives an alpha. Then z takes that, and gives a beta. {abs} Close v, then u, and the type is exactly the one claimed. u and x are never used, and that does no harm."
 },
 {
  "id": "F16",
  "ch": 5,
  "ti": "W: (b), line by line",
  "vo": "For b, the same five flags. {x} x takes u twice: once to get a delta-to-alpha, then again to get an alpha. {z} z turns that into a beta. {abs} And the two lambdas close as before. {t} In plain words: type checking is mechanical. Each line follows from the shape of the term."
 },
 {
  "id": "F17",
  "ch": 6,
  "ti": "Q: build an inhabitant",
  "vo": "Problem six. Find a term of each of these two types, with nothing in the context to start from. {pause} Your turn. <gap 4>"
 },
 {
  "id": "F18",
  "ch": 6,
  "ti": "W: (a), searching for γ",
  "vo": "Start with a. {flags} Each arrow on the outside becomes a flag: x, y, and z. What's left to make is a gamma. {search} Only x can make a gamma, and it needs two alphas. y is an alpha, so give it y, twice. {lines} x y is alpha to gamma, and x y y is a gamma. {close} Close the flags for z and y. z is never used, and that's fine. {ans} So the answer is lambda x, lambda y, lambda z, x y y."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "W: (b), a chain of two",
  "vo": "Now b. {flags} Again three flags, and a gamma to make. {search} Only y gives a gamma, but it needs an alpha. Only x gives an alpha, and what x needs is exactly y. {lines} So x y is an alpha, and y of x y is the gamma. {close} Close the flags. {ans} The answer is y, applied to x of y, under three lambdas. {t} In plain words: to make an atom, find what produces it, and work back to its inputs."
 },
 {
  "id": "F20",
  "ch": 7,
  "ti": "Q: inhabit it with what you're given",
  "vo": "Problem seven. Now the context gives you an x to work with. Find a term of each type. {pause} Try it. <gap 4>"
 },
 {
  "id": "F21",
  "ch": 7,
  "ti": "W: (a) and (b)",
  "vo": "Start with a. {a} The outer arrows give flags y and z. x makes the gamma from an alpha and a beta. z is the alpha, and y of z is the beta. {aa} So the answer is x z, applied to y z. That's x used the way S would use it. {b} In b, the flags are y and z again. x wants an alpha, a beta, and an alpha again. {bb} So give it y, then z of y, then y."
 },
 {
  "id": "F22",
  "ch": 7,
  "ti": "W: (c), build the function x needs",
  "vo": "Now c. {flags} Raise flags for y and z. The goal is a gamma. {y} y could make the gamma, but it needs an alpha. Only z makes an alpha, and z needs a beta, which we don't have. {x} So use x instead. x wants a function from beta to gamma, and we can build one: take a beta, u, turn it into an alpha with z, then into a gamma with y. {xl} Hand that function to x, and there's our gamma. {ans} Close the two flags, and that's the answer. {t} In plain words: when the input you need is a function, build it with one more lambda."
 },
 {
  "id": "F23",
  "ch": 8,
  "ti": "Q: Thinning, two cases",
  "vo": "Problem eight. Thinning says that if a term has a type in some context, it keeps that type in any bigger context. The proof goes by induction on the derivation, and the lambda case is done for you. Do the variable case, and the application case. {pause} Your turn. <gap 4>"
 },
 {
  "id": "F24",
  "ch": 8,
  "ti": "W: the (var) case",
  "vo": "Suppose the last step was the variable rule. {small} Then x, of type sigma, is in the small context. {big} Everything in the small context is in the big one too. {var} So the variable rule gives the same judgement in the big context. That rule has no premisses, so no induction hypothesis is needed."
 },
 {
  "id": "F25",
  "ch": 8,
  "ti": "W: the (appl) case",
  "vo": "Now suppose the last step was the application rule. It had two premisses. {ih} By the induction hypothesis, both still hold in the big context. {appl} Apply the rule there, and you get the conclusion in the big context. {abst} The lambda case adds a declaration to both contexts. That's why the hypothesis has to hold for every bigger context. {t} In plain words: the rules only look things up in the context, so extra declarations never get in the way."
 },
 {
  "id": "F26",
  "ch": 9,
  "ti": "Q: Uniqueness of Types",
  "vo": "Last one, problem nine. Prove that in a given context, a term can't have two different types. You can use the generation lemma: the shape of a term tells you which rule gave it its type, and what the premisses were. {pause} Try it. <gap 4>"
 },
 {
  "id": "F27",
  "ch": 9,
  "ti": "W: variables and applications",
  "vo": "Go by the shape of M. {v} If M is a variable, generation says both types come from the context. {v2} But a context declares each variable only once, so they're the same type. {a} If M is an application, generation gives P two arrow types. {ih} By the induction hypothesis on P, they're the same arrow. {a2} So their outputs match, and those outputs are sigma and tau."
 },
 {
  "id": "F28",
  "ch": 9,
  "ti": "W: abstractions",
  "vo": "Now the last case: M is a lambda. {g} Generation, used twice, gives two types for the body, both in the context extended with x. {rho} And the input type, rho, is written right there in the term, so both types start with rho. {ih} The induction hypothesis says the two body types agree. It's used in a bigger context, which is why it has to hold for every context. {chain} Same input, same output: the same type. {curry} Without the annotations, this would fail: the identity function would have many types. {t} In plain words: Church-style terms carry their types with them, so the type is never in doubt."
 },
 {
  "id": "F29",
  "ch": 10,
  "ti": "Nine answers",
  "vo": "That's all nine. {back} If one tripped you up, go back to its four seconds, and try it again before watching the answer. {title} Pause, and type."
 }
];
