// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Only What Fits";
export const SLUG = "only-what-fits";
export const CHAPTERS = ["Cold open","The untyped calculus in ninety seconds","Simple types","Who writes the types? Church vs Curry","Three rules","Writing derivations down","Three questions, and terms as proofs","What λ→ guarantees about typing","Computing with types","The troubles, gone","The price, and the wider world","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "A function that won't take a type",
  "vo": "Here's a function applied to itself. Try to give it a type. {badge} The first x is a function, from some sigma to some tau. The second x is its input, so it has type sigma. {equal} But it's the same x. So sigma-to-tau would have to equal sigma: {box} a box that contains itself, forever. {crack} There is no such type."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "The promise",
  "vo": "Here's the promise. Some terms misbehave: one eats itself, one never finishes, one gives every function a fixed point. {sieve} Give every variable a type, check three small rules, and all of them are filtered out. {drop} What gets through always computes to an answer. {flip} And, oddly, every typed term turns out to be a proof: a type can be read as a theorem."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Three ways to build, one way to compute",
  "vo": "The lambda calculus has three ways to build a term: a variable, an application, and an abstraction, the function taking x to M. {beta} And one rule to run it: plug the input into every hole the variable left. {paths} Some terms can be run in more than one order, {meet} but the paths meet again: an answer, if there is one, is unique."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Too liberal",
  "vo": "This language is tiny, and it can compute anything a computer can. But it's too liberal. It lets a function eat itself. {omega} It lets calculations run forever. {fix} And it gives every function a fixed point, even \"add one\". {card} Three troubles, and one cure."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "A function has a domain",
  "vo": "In mathematics, a function comes with a domain: the things it's allowed to take. Square on the natural numbers takes three, {bounce} and refuses three and a half. {rational} Square on the rationals takes both. Same rule, different function. {missing} That's the missing ingredient. Let's add it."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "One arrow",
  "vo": "Types start with type variables: alpha, beta, gamma, and so on. Then there's exactly one way to build more: if sigma and tau are types, so is sigma arrow tau, the type of functions from one to the other. {grammar} That's all. {examples} Gamma, beta to gamma, and so on, nested as deep as you like. {aside} One quick warning: these alphas and betas are types. They have nothing to do with renaming, or with beta-reduction."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "What types mean",
  "vo": "Type variables stand for basic types, like nat for natural numbers, or list. {arrow} An arrow type is a type of functions: nat to real is every function from naturals to reals. And an arrow type can take a function as its input. {sets} One distinction to keep: the set of natural numbers belongs to mathematics; nat is how a program represents it."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "The two bracket rules match",
  "vo": "Two conventions save brackets. Arrows group to the right, {app} and application groups to the left. {fit} They're made for each other. If f takes a rho, then a sigma, and gives a tau, then f x has type sigma to tau, and f x y has type tau. {peel} Each argument peels off one arrow."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Typing by common sense",
  "vo": "Write M colon sigma for \"M has type sigma\". Each variable gets exactly one type. {appl} Now, common sense. An application M N makes sense only if M is a function and N fits its input: then the result has the output type. {abst} An abstraction, lambda x M, maps x's type to M's type. The identity function, for instance, has type sigma to sigma. {selfapp} And x applied to itself? It would need sigma-to-tau to equal sigma. No type at all. {typable} A term that does have some type is called typable."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Who writes the types?",
  "vo": "Who writes the types down? In Church's style, every bound variable gets its type right where it's introduced. {curry} In Curry's style, you write no types at all, and work out whether some types would fit."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Curry-style: solving for types",
  "vo": "Curry style. Take this term, with no types at all. {left} It's an application, so the left part is a function, from some A to some B. B must itself be a function type, and z's type must match what it returns. {right} Then y and x pick up constraints too, and two of them force types to be equal. {scheme} What's left is a general scheme. {fill} Fill it in however you like, and the term has a type: in fact, many different ones."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Church-style: contexts and judgements",
  "vo": "Church style: the bound variables carry their types at their lambdas. {context} The free ones, x and y, get theirs from a context: a list of declarations. {judgement} Put it all together and you get a judgement: {read} in this context, this term has this type. In mathematics and logic, types are usually fixed in advance, so from here on we'll write them down."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "The vocabulary",
  "vo": "Some vocabulary. Terms now carry a type on every lambda. {statement} A statement says a term has a type. {declaration} A declaration is a statement about a variable. {context} A context is a list of declarations, each about a different variable. {judgement} And a judgement puts a context in front of a statement. The context can even be empty."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Three rules",
  "vo": "A rule has premises above a line and a conclusion below: if everything above holds, you may conclude what's below. There are three rules. {var} The variable rule: a variable has whatever type the context says. {appl} The application rule: if M is a function from sigma to tau, and N has type sigma, then M N has type tau. {abst} And the abstraction rule: if M has type tau when x has type sigma, then lambda x of type sigma, M, is a function from sigma to tau. Above the line, x is free, so the context must say what it is. Below, x is bound, and the lambda carries its type. {one} One rule for each way of building a term."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "(abst) moves a declaration",
  "vo": "Here's the abstraction rule in action. Above the line, z is free in y z, so the context has to say what it is. {bar} Apply the rule, {move} and the declaration moves: off the shelf, and into the lambda. The context shrinks by one, and the type grows an arrow. {caption} Free above the line; bound below."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "The first derivation",
  "vo": "Let's derive a type. {i} Two variables, typed straight from the context: {ii} y, and z. {iii} The application rule joins them: y z has type beta. {iv} Then abstraction, twice: first z moves into its lambda, {v} then y. The context is empty, and the term has type alpha-to-beta, to alpha, to beta. {legal} A term with a derivation like this is called legal. {read} And every rule can be read two ways: downward, from what you have to what follows; or upward, from what you want to what you need."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "The Three Readings",
  "vo": "Line the rules up against mathematics, {logic} logic, {lam} and our type system. {rows} Applying a function, using an implication, and the application rule are the same move: from \"A to B\" and an A, get a B. And building a function, proving an implication by assuming A and deriving B, and the abstraction rule are the same move too. {flag} The assumption in logic is exactly the declaration in the context."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "Tree to list",
  "vo": "A tree shows the structure, but it spreads out fast. {list} So write the same derivation as a list: one judgement per line, with a note saying which rule made it, and from which lines. {swap} The order is almost free. Lines one and two can swap. {order} The only rule is that a line comes after the lines it uses."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "Flags",
  "vo": "Look at the left of every line: the same context, over and over. {flags} Flag notation writes each declaration once, as a flag, and its pole runs down beside every line that may use it. When an abstraction discharges a declaration, its pole ends. {short} And since the variable rule is trivial, we can let it happen silently. Three lines. {caption} From here on, flags: they read top to bottom, like a proof in a textbook."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "Three questions",
  "vo": "Every typing problem asks about one of the slots. Given a term, does it have a type at all? {check} Given a whole judgement, is it right? {find} And given a type, is there any term of that type? {decide} In simple types, all three can be settled by an algorithm. In richer systems, that third question often can't."
 },
 {
  "id": "F21",
  "ch": 6,
  "ti": "Finding a type, goal by goal",
  "vo": "Now the first question, done the way you'd actually do it: start from what you want, and work upward. {abst1} The term is a lambda, so only the abstraction rule can produce it: raise a flag, and ask for the type of the body. {abst2} Another lambda, another flag. {appl} Now an application, so the application rule splits the goal in two. {var} Both are variables, answered straight from the flags. {down} Then the types flow back down, and we have a derivation."
 },
 {
  "id": "F22",
  "ch": 6,
  "ti": "The broken twin",
  "vo": "Change one letter, so z has type beta. {search} Run the same search. {jam} At the application, y wants an alpha, but z is a beta. The plug won't fit. {verdict} This term has no type."
 },
 {
  "id": "F23",
  "ch": 6,
  "ti": "Type checking",
  "vo": "Second question: check a whole judgement. {split} The term is an application, so split it in two, and make a note: the types still have to match. {arg} The argument, y x, is typed straight from the context: beta. {fun} The function takes a beta and a gamma, and returns the beta. {fit} So the input it wants is beta, and the argument is a beta. It fits. The judgement holds."
 },
 {
  "id": "F24",
  "ch": 6,
  "ti": "Term finding",
  "vo": "Third question: here's a type. Is there a term of it? {x} It's an arrow type, so try the abstraction rule: assume an x of type A, and look for something of type B to A. {y} Another arrow: assume a y of type B, and now we need an A. {found} But x is right there. {build} Then build back down: lambda y, x. Then lambda x, lambda y, x. {compare} Checking starts from a term and works out types; finding starts from a type and works out terms."
 },
 {
  "id": "F25",
  "ch": 6,
  "ti": "Propositions as types",
  "vo": "Now read that again, as logic. {gold} Assume x is a proof of A. Assume y is a proof of B. Then x is still a proof of A. So the function taking y to x turns any proof of B into a proof of A: it proves B implies A. And the whole term proves A implies B implies A. {pat} Propositions are types, and proofs are terms. {term} The term is the proof: the whole derivation can be rebuilt from it. {slogan} Find a term of a type, and you've proved a theorem."
 },
 {
  "id": "F26",
  "ch": 6,
  "ti": "Pause and try",
  "vo": "Your turn. Find a term of this type, with nothing assumed. {count} Pause the video, and try. ... {reveal} Here's one: take x, y, and z, and return x applied to y, twice. Z is never used. And as logic: if two A's give you C, then from an A and a B, you get C."
 },
 {
  "id": "F27",
  "ch": 7,
  "ti": "Every free variable is declared",
  "vo": "First guarantee: in any derivable judgement, every free variable of the term is declared in the context. {wires} Every dangling wire lands somewhere: {dom} on a declared variable. {doubt} Free variables get their types from the context, bound ones from their lambda, so no variable's type is ever in doubt."
 },
 {
  "id": "F28",
  "ch": 7,
  "ti": "Proof by structural induction",
  "vo": "How do you prove something about every derivation? By structural induction: assume it holds for the premises of the last rule, and show it holds for the conclusion. Three rules, three cases. {var} For a variable, it's in the context by definition. {appl} For an application, the free variables of M N are those of M and those of N. {abst} For an abstraction, the lambda removes exactly the variable it took off the shelf. {baton} It looks like reasoning backwards, but really the property just rides down the derivation, rule by rule."
 },
 {
  "id": "F29",
  "ch": 7,
  "ti": "Junk doesn't matter",
  "vo": "Three more facts, all saying the same thing: junk in the context doesn't matter. Add a declaration of a variable you never use: still derivable. {cond} Remove one: still derivable. {perm} Shuffle the order: still derivable. {caption} Add junk, remove junk, shuffle: nothing changes. {lists} We keep contexts as ordered lists anyway, because in richer type systems, one declaration can depend on another."
 },
 {
  "id": "F30",
  "ch": 7,
  "ti": "The shape picks the rule",
  "vo": "Look at the rules again: there's exactly one for each shape of term. {gen} So any derivation can be read backwards: the shape of the term tells you which rule came last. That's the Generation Lemma. {sub} Two consequences. Every piece of a legal term is legal on its own. {uniq} And in a given context, a term has at most one type, unlike in Curry's style, where many types fit."
 },
 {
  "id": "F31",
  "ch": 8,
  "ti": "β with types",
  "vo": "Computing works exactly as before: plug the argument into the holes, and drop the type annotation. {paths} Here's a typed term that can be run two ways. {badges} Watch the badges: every term along both paths has the same type, beta. {cr} And since reduction never looks at types, the paths still meet: Church-Rosser holds with types too."
 },
 {
  "id": "F32",
  "ch": 8,
  "ti": "Substitution keeps types",
  "vo": "Here's why types survive: the Substitution Lemma. {copy} Substitute N for x, where N has the same type as x, {result} and the result has the same type as before. To the type checker, an x of type sigma and an N of type sigma look exactly alike."
 },
 {
  "id": "F33",
  "ch": 8,
  "ti": "Subject Reduction",
  "vo": "That gives the big one: Subject Reduction. If a term has a type, everything it reduces to has the same type. {nat} Three plus five is a number, and so is eight. {example} Our checked term reduces in one step, and its type stays gamma to beta. {key} The proof's key case is a single beta step. Generation splits the redex into a function and its argument, and opens up the lambda. The types are forced to match: the input has exactly the type the function expects. Then the Substitution Lemma finishes it."
 },
 {
  "id": "F34",
  "ch": 8,
  "ti": "Every computation ends",
  "vo": "And the other big one: Strong Normalisation. Every legal term reaches a normal form, whatever order you compute in. {gauge} Picture a gauge on the term that drops with every step and can never go below zero: it has to stop. {fast} Finite isn't the same as fast, though: nobody says how high the gauge starts. {prog} And no general-purpose programming language can promise this: any language powerful enough has programs that never end."
 },
 {
  "id": "F35",
  "ch": 9,
  "ti": "No self-application",
  "vo": "Now the troubles, one at a time. Suppose some term M could be applied to itself. {gen} Generation says the first M has a function type, sigma to tau, and the second has its input type, sigma. {uniq} Uniqueness of types says those are the same type. {imp} Impossible. {strike} No term can be applied to itself."
 },
 {
  "id": "F36",
  "ch": 9,
  "ti": "Normal forms, guaranteed",
  "vo": "The second trouble falls to Strong Normalisation: every typed computation ends. {omega} And the term that looped forever? It can't even be written with types. It's built out of x applied to itself. {strike} Two down."
 },
 {
  "id": "F37",
  "ch": 9,
  "ti": "Not every function has a fixed point",
  "vo": "The third: does every function have a fixed point? Take any function from sigma to tau, where sigma and tau differ, and suppose F of M equals M. {types} Then M has type sigma, and F of M has type tau. {cr} By Church-Rosser, they reduce to a common term, N. {sr} By Subject Reduction, N has type tau, and also type sigma. {contra} Contradiction. {gone} All three problems, gone. And everything good about the untyped calculus carries over."
 },
 {
  "id": "F38",
  "ch": 10,
  "ti": "Too weak",
  "vo": "So what's the catch? Numbers still work: apply f, n times, and every numeral has the same type. {add} You can add them, and multiply them. And that's about it. {card} Simple types fix everything, {weak} and in doing so they take away too much: this system can't express most computable functions."
 },
 {
  "id": "F39",
  "ch": 10,
  "ti": "Buying power back",
  "vo": "You can buy the power back. The language P C F adds a fixed-point constant at every type, which unfolds itself on demand. {turing} It's Turing-complete again, and, of course, non-termination comes back with it. It's the classic model of functional programming, {eval} including the choice of evaluation order: call by value, which evaluates the argument first, or call by name, which plugs it in unevaluated."
 },
 {
  "id": "F40",
  "ch": 10,
  "ti": "Curry-style in your compiler",
  "vo": "Curry's style lives on in compilers. Programmers don't want to write types, so the compiler works them out. It finds the most general type, the principal type, {inst} and every other type the term could have is an instance of it. {algo} The algorithm solves equations between types, just as we did by hand, and it was found independently by Hindley, Curry, and Milner."
 },
 {
  "id": "F41",
  "ch": 10,
  "ti": "Where it came from",
  "vo": "A little history. Bertrand Russell invented the first type theory, early in the twentieth century, for the foundations of mathematics. In nineteen forty, Alonzo Church simplified it and wrote it in lambda notation: the simply typed lambda calculus. Turing proved the first normalisation result; Sanchis and Tait proved strong normalisation in the sixties. {card} The whole system fits on one card. {read} To go further, Hindley covers the logic side, and Pierce the programming side."
 },
 {
  "id": "F42",
  "ch": 11,
  "ti": "One arrow, three rules",
  "vo": "One arrow, and three rules. {rules} A variable is what the context says, an application must fit, and an abstraction moves a declaration into the lambda. Everything that passes computes to an answer, and every type that has a term is a theorem with a proof. {beyond} To do real mathematics we need richer types, without letting the old troubles back in. {title} That's where type theory goes next."
 }
];
