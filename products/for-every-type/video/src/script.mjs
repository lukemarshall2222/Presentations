// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "For Every Type";
export const SLUG = "for-every-type";
export const CHAPTERS = ["Cold open","Simple types in ninety seconds","Terms that take types","What type does it have?","Two new rules","The system λ2","A derivation in λ2","Computing in λ2","What carries over","Data out of nothing","The wider world","Where it came from","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Which one is *the* identity?",
  "vo": "Here's the function that hands back whatever you give it. Or rather, here are several of them: one for numbers, one for booleans, one for functions. With simple types, every function is stuck at one type. {jam} A general version, with some fixed type alpha, won't take a number. {slot} What we want is one identity, tuned to a type when you use it. So let the function take the type as an input. {drop} Hand it nat, or bool, or a function type, and out comes the identity for that type."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "The promise",
  "vo": "So far, terms depend only on other terms. {lights} Now terms can depend on types. That takes one new kind of type and three new rules, {pills} and it keeps every guarantee of simple types: unique types, types preserved by computing, and computations that always end. {cards} And it can build numbers, booleans and data structures out of nothing but types."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Types and judgements",
  "vo": "A quick recap of simple types. Types are built from type variables with a single arrow: sigma to tau is the type of functions from sigma to tau. {judge} A judgement says: in this context, this term has this type. The context lists the types of the free variables. {binder} And every lambda carries the type of its variable."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Three rules, and flags",
  "vo": "Three rules. The variable rule: a variable has the type its declaration says. {appl} The application rule: a function from sigma to tau, applied to a sigma, gives a tau. {abst} The abstraction rule: if M has type tau, assuming x has type sigma, then lambda x, M is a function from sigma to tau, and the assumption moves into the lambda. {flags} Derivations are written with flags: each declaration is a flag, and its pole runs down beside every line that may use it."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Safe, and rigid",
  "vo": "What do simple types buy? Every term has at most one type. Computing never changes a type. And every computation ends. {grid} Here, terms depend only on terms: a lambda abstracts a term variable, and application feeds in a term. That's called first order. {rigid} But it's rigid: each function is built for one type, and stays there. {weak} And on numbers, you can add and multiply, and not much else."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "The polymorphic identity",
  "vo": "Here it is: lambda alpha, lambda x of type alpha, x. The first lambda takes a type. {star} Its own type is star, the type of all types: alpha, star, just says alpha is a type. On its own, it isn't an identity yet. {nat} Hand it a type, say nat, and compute: the nat flows into every alpha, and out comes the identity on numbers. {fun} Hand it nat to bool, and you get the identity on functions. {second} A term that depends on a type: that's called second order."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Twice",
  "vo": "A second example: applying a function twice. In simple types you can write it, but only for one fixed type and one fixed function. {def} Abstract over both: first the type, then the function. Call it D. {nat} Give it nat, and you get apply-twice, for numbers. {suc} Give it the successor function too, and you get the function that adds two. {args} One type argument, then two term arguments."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Composition",
  "vo": "And composition: three type arguments, then two functions, f and g, and the result is g after f. {feed} Feed it three types and two functions, and it computes to exactly the composite. {pic} From A to B, then from B to C: one arrow straight across. {gen} This is what programmers call generics: write the code once, and pass in the types."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "A tempting guess, and why it fails",
  "vo": "What type should the polymorphic identity have? We know the inner part has type alpha to alpha. {guess} So here's a guess: it takes a type, and returns an alpha to alpha. {rename} But rename the bound alpha to beta. That's the same term, since renaming a bound variable changes nothing. Yet the guessed type changes. {escape} The problem: on the left, alpha is bound. On the right, it has escaped."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "The Π binder",
  "vo": "The fix is a new binder, for types: pi. Pi alpha, alpha to alpha, reads: for every type alpha, a function from alpha to alpha. {rename} Now the alpha in the type is bound too, so renaming works on both sides at once. {more} Twice gets the type: for every alpha, a function on alpha, to a function on alpha. And composition: for every alpha, beta and gamma."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Why \"Π\"?",
  "vo": "Why the letter pi? {tuple} Picture a polymorphic function as an endless tuple, with one component for every type: the identity on numbers, the identity on booleans, and so on. {product} In mathematics, pi is the product sign, the way sigma is the sum sign. A pi-type is the product of all those types."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "(abst2)",
  "vo": "Now the rules. The second-order abstraction rule is a twin of the ordinary one. If M has type A, assuming alpha is a type, then lambda alpha, M has type pi alpha, A. {inst} The declaration moves off the context and into the lambda, just as before. But this time it's a type declaration, and the type gains a pi instead of an arrow. {ctx} So contexts can now hold type declarations too."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "(appl2)",
  "vo": "And the second-order application rule. If M has type pi alpha, A, and B is a type, then M applied to B has type A, with B in place of alpha. {inst} The polymorphic identity, applied to nat, has type nat to nat. {side} The side condition matters: B has to be a type, or it wouldn't fit the slot."
 },
 {
  "id": "F14",
  "ch": 5,
  "ti": "Five ways to build",
  "vo": "Here's the whole system, called lambda two. Types: type variables, arrows, and now pi-types. {terms} Terms come in five shapes: a variable; two kinds of application, to a term or to a type; and two kinds of abstraction, over a term or over a type. {vars} So there are two kinds of variables: term variables like x and y, and type variables like alpha and beta. {runs} And runs of binders can be written together."
 },
 {
  "id": "F15",
  "ch": 5,
  "ti": "Declare before you use",
  "vo": "Contexts change too. A statement can now say a term has a type, or that something is a type. {rule} And since type variables are now variables like any other, they have to be declared before anything uses them. {build} Start from the empty context. Declare alpha. Now x can have type alpha to alpha. {more} Declare beta, and y can use both. {swap} Swap x above alpha, and x would be using a type that doesn't exist yet. That's not a valid context."
 },
 {
  "id": "F16",
  "ch": 5,
  "ti": "The missing rule",
  "vo": "Put the rules side by side, and there's a gap. {gap} The second-order application rule needs to know that B is a type. But no rule ever concludes that something has type star, so that rule could never be used. {form} The fix is a formation rule: B is a type, as long as every type variable in it has been declared. {leaves} Like the variable rule, it has no premises, so it only appears at the leaves."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "Six rules",
  "vo": "So lambda two has six rules: the three of simple types, {twins} and three new ones, a twin for each. {legal} A term is legal if, in some valid context, it has some type."
 },
 {
  "id": "F18",
  "ch": 6,
  "ti": "Typing Twice, goal by goal",
  "vo": "Let's derive Twice's type. Start from what we want, with nothing assumed. {abst2} The term starts with a second-order lambda, so the second-order abstraction rule must come last: raise a flag, alpha is a type, and ask for the type of the body. {abst} Two ordinary lambdas: two more flags, f and x. {appl} What's left is plain simple types: f x has type alpha, and so does f of f x."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "Types flow down",
  "vo": "Now the types flow back down. {x} Closing the x flag gives alpha to alpha. {f} Closing the f flag gives a function on alpha, to a function on alpha. {pi} And closing the alpha flag turns it into a pi: for every type alpha. {done} That's exactly the type we guessed, now derived."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "Using it",
  "vo": "Now use it. With nothing assumed, D has this pi type. {thin} Because junk in the context doesn't matter, the judgement holds in any valid context. {appl2} In one where nat is a type, the second-order application rule gives D nat a type: a function on numbers, to a function on numbers. {suc} Add the successor function, and D nat suc maps numbers to numbers. {two} Add the number two, and the whole thing is a number. Each argument peels one layer off the type."
 },
 {
  "id": "F21",
  "ch": 7,
  "ti": "Two kinds of β",
  "vo": "Computing works the same way, at both levels. Apply a term-level lambda to a term, and the term flows into the holes. {type} Apply a type-level lambda to a type, and the type flows into the holes, {ex} which now sit inside type annotations. {rename} And bound type variables can be renamed, just like bound term variables."
 },
 {
  "id": "F22",
  "ch": 7,
  "ti": "The chain",
  "vo": "Here's Twice, applied to nat, the successor, and two. {t} First the type goes in. {f} Then the function. {n} Then the number, leaving the successor of the successor of two. {sr} Every line has the same type, nat. You could derive each one. Or use Subject Reduction once: computing never changes a type."
 },
 {
  "id": "F23",
  "ch": 8,
  "ti": "What carries over",
  "vo": "What about the guarantees of simple types? Almost all of them carry over: every free variable is declared, junk in the context doesn't matter, and the shape of a term picks its rule. {more} Types are unique, substitution and computing preserve types, and every computation ends. {perm} The one casualty is shuffling the context freely, because a declaration can now depend on an earlier one."
 },
 {
  "id": "F24",
  "ch": 8,
  "ti": "Pause and try",
  "vo": "Your turn. In how many orders can these four declarations make a valid context? {count} Pause the video, and count. ... {five} Five. {why} Alpha and beta must both come before f, and alpha before x."
 },
 {
  "id": "F25",
  "ch": 9,
  "ti": "Numbers as a type",
  "vo": "Now the surprise. Define a type called Nat: for any type alpha, given a step function and a starting point, produce an alpha. {nums} Its values are the numerals. Zero takes a type, a step, and a start, and returns the start. One applies the step once. Two applies it twice. {run} Hand Two the type nat, the successor function, and zero, and it computes to two. {none} No numbers were added to the language. The type is the data type."
 },
 {
  "id": "F26",
  "ch": 9,
  "ti": "Successor and addition",
  "vo": "Successor: take a numeral n, run it, then apply the step one more time. {one} The successor of One computes to Two. {add} Addition: run n from the start, then run m on top of the result. {three} One plus two gives three steps."
 },
 {
  "id": "F27",
  "ch": 9,
  "ti": "Booleans as a type",
  "vo": "Booleans work the same way. A Bool is anything that, given two options of any type, picks one. {tf} True picks the first, and False the second. {neg} Negation swaps the options. {and} And: if u is true, the answer is v; otherwise, false. {lists} Lists and trees can be built the same way."
 },
 {
  "id": "F28",
  "ch": 9,
  "ti": "More power, still safe",
  "vo": "So how strong is this? With simple types, on numbers, you could add and multiply, and little else. {l2} Lambda two can define every function that second-order arithmetic can prove total: exponentiation, Ackermann's function, and far beyond. {sn} And still, every computation ends."
 },
 {
  "id": "F29",
  "ch": 9,
  "ti": "Falsity",
  "vo": "One more type: for every type alpha, an alpha. A value of every type at once. {logic} Read as logic, it says every proposition is true: it's falsity. {none} No closed term has this type, which means falsity has no proof: the logic is consistent. {any} But assume you had one, and you could produce a value of any type you like. From falsity, anything follows."
 },
 {
  "id": "F30",
  "ch": 10,
  "ti": "Parametricity",
  "vo": "Polymorphic functions have a striking property, called parametricity. A function that works for every type can't look inside the type it's given: it has to treat it as a sealed box. {peek} A function that adds one to numbers but empties lists isn't like that: it has to inspect the type first. {only} One consequence: the only closed term of type for every alpha, alpha to alpha, is the identity. The type alone tells you what the function does."
 },
 {
  "id": "F31",
  "ch": 10,
  "ti": "Self-application, tamed",
  "vo": "Here's something simple types forbid: a function applied to itself. {typed} In lambda two, it can be typed. Let x be polymorphic. {uses} Feed it the type sigma to sigma, and it becomes a function on sigma to sigma. Feed it sigma, and it becomes something of type sigma to sigma: exactly the input the first one wants. {erase} Erase the types, and it's x applied to x. But the term that loops forever still has no type, and every computation still ends."
 },
 {
  "id": "F32",
  "ch": 10,
  "ti": "A circle that holds",
  "vo": "There's a circle hiding here. For every alpha, alpha to alpha is itself a type, yet it talks about every type, itself included. {imp} Definitions like that are called impredicative. {russell} Bertrand Russell banned them from his theory of types, fearing contradictions. {girard} Girard showed that here, the circle is harmless: lambda two is consistent."
 },
 {
  "id": "F33",
  "ch": 10,
  "ti": "The cost: inference",
  "vo": "There is a price. With simple types, a compiler can work out the types for you. {full} With full lambda two, it can't: type inference is undecidable. {ml} So real languages stop just short. They use a weaker polymorphism that keeps inference automatic: the polymorphism in languages like ML and Haskell."
 },
 {
  "id": "F34",
  "ch": 11,
  "ti": "Where it came from",
  "vo": "It was discovered twice. Jean-Yves Girard defined it in his thesis in nineteen seventy-two, calling it System F, to capture the functions that second-order arithmetic proves total. Two years later, John Reynolds found it independently, as the polymorphic lambda calculus, to capture what it means for a program to work uniformly at every type. {card} New: terms that depend on types, and pi-types. Kept: every guarantee of simple types. The cost: types can't always be inferred. {read} For more, there's Proofs and Types, by Girard, Lafont and Taylor."
 },
 {
  "id": "F35",
  "ch": 12,
  "ti": "For every type",
  "vo": "Let terms take types as inputs, and one function serves every type. {recap} A new binder, pi, says for every type. Two new rules use it, and one more says what counts as a type. Everything simple types promised still holds, and numbers and booleans fall out of the types themselves. {cells} Terms can depend on terms, and now on types. What if types could depend on things too? {title} That's where type theory goes next."
 }
];
