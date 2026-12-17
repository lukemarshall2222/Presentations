// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Types From Terms";
export const SLUG = "types-from-terms";
export const CHAPTERS = ["Cold open","Simple types in ninety seconds","Families of types","Π: the output type depends on the input","The rules of λP","A first derivation","Propositions as types","Implication and for-all","Proving a theorem, backwards","Your turn","The wider world","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "A type with a number in it",
  "vo": "Here's a type with a number inside it: vectors of exactly three numbers. {fit} Four, one, seven fits. Four, one doesn't: wrong length, so wrong type. Change the three, and you get a different type: a type that depends on a value. {prop} And here's a stranger one: a type that is a statement. Three is prime. {proof} What would a value of this type be? A proof."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "The missing cell",
  "vo": "Ordinary functions are terms that depend on terms. {cell} Now let types depend on terms, and two things happen. {fam} Types become families: one type for every value. {logic} And logic moves into the type system. A statement is a type, a proof is a program, {check} and checking a proof is just type checking."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Terms, types, judgements",
  "vo": "A quick recap of simple types. Types are built from type names and variables with one arrow. {terms} Terms are variables, applications, and functions, and every function says the type of its input. {judge} A judgement says: in this context, this term has this type. {star} And one more symbol: star, the type of all types. Nat has type star means: nat is a type."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Three rules, and flags",
  "vo": "Three rules do the work. Variable: a variable has the type its declaration says. {appl} Application: a function from A to B, fed an A, gives a B. {abst} Abstraction: if M has type B, assuming x has type A, then the function lambda x, M has type A to B. {flags} Derivations are written with flags: each declaration is a flag, and its pole runs down beside every line that may use it."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Computing, and a fixed output type",
  "vo": "Computing is beta-reduction: feed a function an argument, and it flows into every x. {fixed} And in simple types, a function's output type is fixed in advance. Nat to nat returns a nat, whatever you feed it. {grid} Hold on to that: the output type is fixed. That's the part we're about to change."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "A type for every number",
  "vo": "Take the multiples of a number n. {zero} Zero gives just zero. {fan} One gives every natural number. Two gives the evens. One set, one type, for every number. {type} As a function, that's lambda n, S of n: it takes a term and returns a type. Its type is nat to star: a number in, a type out. This is called a family of types, or an indexed type."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Vectors",
  "vo": "Programmers know this one. V of n is the type of vectors of length n: another family, nat to star. {members} V zero holds only the empty vector, V three holds triples. {promise} With types like these, a function can promise to return exactly three things, or refuse an empty vector, before the program ever runs."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Statements about a number",
  "vo": "Now let the family produce statements instead of sets. P of n is the statement: n is prime. Again nat to star. {three} Feed it three: three is prime, which is true. {four} Feed it four: four is prime, which is false. {pred} A function from values to statements is what logic calls a predicate. That's the P in lambda P."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Feeding computes",
  "vo": "Feeding a family a value is ordinary beta-reduction. Lambda n, S of n, applied to three, computes to S of three. {p} Lambda n, P of n, applied to three, computes to P of three: the statement that three is prime. {grid} A term flows into a type. Types that depend on terms."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "An arrow can't say it",
  "vo": "Here's a function a programmer might want: zeros, which returns n zeros. Zeros of three has type V three. Zeros of five has type V five. {arrow} Now write its type as an arrow: nat to V of... what? An arrow's output type is fixed. It can't mention the input. {plug} We need a type whose output depends on the value that goes in."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "The Π-type",
  "vo": "The answer is the pi type. Zeros has type: pi n in nat, V of n. Read it: for every n in nat, a V of n. The output type mentions the input. {same} And when it doesn't, pi is just the arrow: pi n in nat, nat is nat to nat. {short} So the ordinary arrow is the special case where the output doesn't look at the input. Pi is the arrow, grown up. {product} It's also called a dependent product: if the input type had just two values, a pi type would be a pair, one output for each."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Kinds that depend on terms",
  "vo": "The type of a family, nat to star, is a pi type too: pi n in nat, star. And it has a type of its own: box, the type of all kinds. Star has type box, and so does nat to star. {tower} Picture four floors: terms, types, kinds, and box. A vector sits on the ground floor, its type V three one floor up. The family V lives on floor two, its kind on floor three. {not} One thing lambda P leaves out: star to star. A pi's input must be a type of values, never star itself. Families of types over values, yes. Machines that turn types into types, no."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "Four rules that don't change",
  "vo": "In lambda P, nothing is a type, or a kind, until the rules derive it. {sortvar} Four rules carry over unchanged. Sort: the one axiom, star has type box. Variable: a declaration goes on the shelf once its type has been checked, whether that type is a type or a kind. {weak} Weakening: you can add a declaration at the end, as long as its type is well formed. {conv} And conversion: a type can be swapped for one it computes to, as long as the new one is well formed too."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "(form), rewritten for Π",
  "vo": "Three rules change, and each change says the same thing. Formation builds a pi type: if A is a type, and B is well formed assuming x of type A, then pi x in A, B is well formed. {shelf} Notice the second premiss: x goes on the shelf, because B may mention x. {pinned} And the first is pinned at star: the input is always a value. {dial} The dial works on the second premiss only. On star, it builds function types like pi n in nat, nat. On box, it builds the kinds of families, like pi n in nat, star."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "(appl): the argument goes into the type",
  "vo": "Application changes too. If M has type pi x in A, B, and N has type A, then M applied to N has type B, with N in place of x. The argument goes into the output type. {inst} So zeros, applied to three, {flow} has type V three. The three flows along the wire, into the type."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "(abst), and the Rule Wall",
  "vo": "And abstraction now hands out pi types: if M has type B assuming x of type A, then lambda x, M has type pi x in A, B, provided that pi type is well formed. {inst} For example, lambda n, zeros of n, has type pi n in nat, V of n. {wall} That's the whole system: seven rules, and only three of them changed. All three changes say the same thing: the output may depend on the input."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "A predicate's kind",
  "vo": "Let's derive something from scratch. Star has type box: the sort rule. Let A be a type: a flag. Under it, A is a type, by the variable rule, and star still has type box, by weakening. {x} Raise a flag, x of type A, and star has type box there too. {form} Close it, and formation gives line five: A to star has type box. {floors} A type of values on the left, star on the right: different floors on each side of the arrow. That's the kind of a predicate on A."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "A predicate, and a dependent type",
  "vo": "Now let P be a predicate on A: another flag. Variable gives P, and weakening carries A and star along. {x} Raise x of type A again. {px} P applied to x is a type: a statement about x. {pi} Close the flag, and formation gives line twelve: pi x in A, P of x, is a type. This time x really occurs in the body. A real dependent type."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "An inhabitant",
  "vo": "Now we build a term. First the type: under flags x and y, {type} line thirteen, then fourteen: P of x to P of x is a type. Close x, and fifteen: pi x in A, P of x to P of x, is a type too. {term} Now the term: raise x and y again. y has type P of x. Abstract over y, {done} then over x. Line eighteen: lambda x, lambda y, y, has type pi x in A, P of x to P of x."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "Two floors, and the short version",
  "vo": "Look at which floor each rule worked on. Box, in the lines about kinds. {star} Star, in the rest. One set of rules, two floors. {short} And most of those lines only check that something is well formed. Skip them, and the derivation shrinks from eighteen numbered lines to four. A computer can fill the rest back in."
 },
 {
  "id": "F21",
  "ch": 5,
  "ti": "One judgement, three questions",
  "vo": "Line eighteen answers three questions at once. {q} Is this term well typed? Does it have this type? And: is there any term of this type at all? {last} Hold on to that last one. It's about to turn into a different question: is this statement true?"
 },
 {
  "id": "F22",
  "ch": 6,
  "ti": "Sets and propositions are both types",
  "vo": "Here's the big idea. A set is coded as a type, and its elements as terms: nat is a type, and three has type nat. {prop} And a proposition is a type too. Its terms are its proofs. p has type A means: p proves A. Such a p is called a proof object. {dict} Start a dictionary: sets and propositions on one side, types on the other."
 },
 {
  "id": "F23",
  "ch": 6,
  "ti": "Inhabited means true",
  "vo": "Truth becomes a question about types. {three} Three is prime: there's a term of this type, a proof, so the lamp lights. {four} Four is prime: no term of this type can exist. The lamp stays dark. {rule} A proposition is true when it is inhabited, and false when it is not. If there's a term, the statement is true, and the term is its proof."
 },
 {
  "id": "F24",
  "ch": 6,
  "ti": "Predicates",
  "vo": "A predicate on a set S has type S to star. {each} For each a in S, P of a is a statement, and it holds for a exactly when that statement is inhabited. Some lamps light, some don't. {row} That's the fifth row of the dictionary."
 },
 {
  "id": "F25",
  "ch": 7,
  "ti": "Implication is the arrow",
  "vo": "What about implies? A implies B is true. {if} That means: if A is true, B is true. If A is inhabited, B is inhabited. {fn} So there is a function turning proofs of A into proofs of B. So A to B is inhabited. {arrow} Implication is the function arrow. A proof of an implication is a function that turns proofs into proofs."
 },
 {
  "id": "F26",
  "ch": 7,
  "ti": "Pause and try: modus ponens",
  "vo": "Try one. A implies that, if A implies B, then B. Find a term of type A to, A to B, to B. {pause} Pause here. <gap 3> {reveal} Take a proof x of A, and a function f from A to B. Apply f to x. Using an implication is just applying a function. {bonus} And chaining implications? That's function composition: g after f."
 },
 {
  "id": "F27",
  "ch": 7,
  "ti": "\"For all\" is Π",
  "vo": "For all works the same way. For all x in S, P of x, is true. So for each x, P of x is inhabited. {fn} So there's a function sending each x to a proof of P of x. And that function's type is a pi type: pi x in S, P of x. {pi} For all is pi. The wire from x into P of x is the for each x."
 },
 {
  "id": "F28",
  "ch": 7,
  "ti": "The rules come for free",
  "vo": "Logic has rules for using and proving for all. Using it: if P holds for every x in S, and N is in S, then P holds for N. {match} Put application beside it: the for all is the pi, and P of N is B, with N in place of x. {intro} Proving it: if P holds for an arbitrary x, it holds for all. That's abstraction, with the flag x of type A. {extra} The type side adds two things: contexts, and proof objects. And abstraction adds one check that logic takes for granted. {arrow} The rules for implies are the arrow cases of the same two. Logic's rules weren't added to the type system. They were already there."
 },
 {
  "id": "F29",
  "ch": 7,
  "ti": "Line (18), read again",
  "vo": "Now read our derivation again. Line twelve says: for all x in A, P of x, is a proposition. Line fifteen: for all x, P of x implies P of x, is a proposition. {proof} And line eighteen proves it, with lambda x, lambda y, y. A tautology. {dark} But for all x, P of x, on its own, has no inhabitant: it isn't a tautology. {dict} Here's the whole dictionary. Notice what's missing: no not, no and, no or, no exists. Just implies and for all. That's minimal predicate logic."
 },
 {
  "id": "F30",
  "ch": 8,
  "ti": "The theorem",
  "vo": "Now a real theorem. Let S be a set, and Q a relation on it. If Q holds for every pair x, y, then it holds for every pair u, u. {assume} In ordinary logic: assume Q holds for all pairs. Let u be in S. {steps} Then Q holds for u and every y. So Q of u, u. That was for arbitrary u, so for all u. And that proves the implication."
 },
 {
  "id": "F31",
  "ch": 8,
  "ti": "Coding it",
  "vo": "To code it, Q needs two arguments. Curry it: instead of Q of the pair a, b, feed Q an a, then a b. {type} So Q has type S to S to star. {goal} And the theorem becomes a type: pi x, pi y, Q x y, to pi u, Q u u. Our job: find a term of that type."
 },
 {
  "id": "F32",
  "ch": 8,
  "ti": "Work from the goal",
  "vo": "Work backwards from the goal. {z} It's an arrow, so use abstraction: assume z, a proof of the left side, and the new goal is pi u, Q u u. {u} That's a pi, so abstraction again: assume u in S. Now the goal is Q u u. {fwd} And now go forwards. z applied to u has type pi y, Q u y: u goes in for x. Apply it to u again: Q u u. The goal is filled."
 },
 {
  "id": "F33",
  "ch": 8,
  "ti": "The proof object",
  "vo": "Here's the answer: lambda z, lambda u, z u u. This little term is the proof. {codes} It codes every step: from the term alone, you can rebuild the whole derivation. {check} And checking the proof means checking its type. Hand it to a type checker, and the type checker checks your mathematics. {conv} One subtlety: the type you compute might differ from the statement you wrote, only by computing. Conversion makes them count as the same."
 },
 {
  "id": "F34",
  "ch": 9,
  "ti": "Your turn",
  "vo": "Your turn. If P implies Q for every x, and P holds for every y, then Q holds for every z. Abstraction has already raised the flags: f, g, and z. Find a term of type Q z. {pause} Pause here. <gap 3> {fg} f applied to z turns a proof of P z into a proof of Q z. g applied to z is a proof of P z. {done} Plug one into the other: f z, g z. Each assumption is a function. You prove the statement by plugging them together until the types line up."
 },
 {
  "id": "F35",
  "ch": 10,
  "ti": "Where the idea came from",
  "vo": "These ideas have a history. Haskell Curry had the first glimpses of dependent types. Nicolaas de Bruijn's Automath, from the late nineteen sixties, was the first system to formalise mathematics in type theory. {howard} William Howard wrote down propositions as types in nineteen sixty-eight, though it was published only in nineteen eighty. That's why it's called Curry–Howard, or Curry–Howard–de Bruijn. {later} Per Martin-Löf built a type theory on lambda P, with dependent pairs and inductive types. And Edinburgh LF uses lambda P as a framework for defining logics."
 },
 {
  "id": "F36",
  "ch": 10,
  "ti": "In real tools",
  "vo": "Today's proof assistants run on these ideas: Coq, now called Rocq, Agda, and Nuprl. {vec} And vectors that carry their length are everyday code in languages like Agda and Idris. {idea} In every one of them, a proof is a term, and checking it is type checking."
 },
 {
  "id": "F37",
  "ch": 10,
  "ti": "Mini ID card",
  "vo": "In short: lambda P. Types that depend on terms. New: families of types and pi types. Seven rules, three of them rewritten for pi. It codes minimal predicate logic. And the big idea: propositions as types, proofs as terms."
 },
 {
  "id": "F38",
  "ch": 11,
  "ti": "Types from terms",
  "vo": "Let types depend on terms, and you get families of types, and functions whose output type depends on their input. {recap} Read those types as statements, and their terms are proofs. Implies is the arrow, for all is pi, and the rules of logic are application and abstraction. {missing} But this logic has no not, no and, no or, no exists. To get them, we need more: {title} the extensions have to be combined."
 }
];
