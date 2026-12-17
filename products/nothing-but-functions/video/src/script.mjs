// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Nothing But Functions";
export const SLUG = "nothing-but-functions";
export const CHAPTERS = ["Cold open","What a function is made of","Stripping it down: λ-terms","Free and bound","Renaming: α-conversion","Substitution, done properly","β-reduction: computing","Normal forms and confluence","Every function has a fixed point","The Ledger, and the wider world","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "A function, given an input",
  "vo": "{line} Here's a function, being given an input. {swap} Swap the input in, where the variable was, and you get three squared, plus one. {ten} Ten."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "The term that never finishes",
  "vo": "Here's another one, written in the same language, using nothing but functions. {swap} Do the same swap: the right half goes into both holes on the left. {same} And out comes... exactly what you started with. {again} Do it again. And again. It never finishes."
 },
 {
  "id": "F03",
  "ch": 0,
  "ti": "Three pieces, and a ledger",
  "vo": "{pieces} This is the lambda calculus: one kind of thing, functions, built two ways... {gear} and run by one rule. It's small enough to fit on a card, and powerful enough to compute anything a computer can. {ledger} Let's build it from scratch, see what it guarantees, and see what goes wrong. Because what goes wrong is the reason types exist."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "From expression to function",
  "vo": "An expression like x squared plus one tells you how to get an output from an input. {dial} Set x to three, and out comes ten. {lambda} Put a lambda x in front, and it becomes the function itself: the function mapping x to x squared plus one. The lambda says x isn't a particular value. It's a placeholder for whatever comes in. {cards} So x squared, on its own, is a number. Lambda x, x squared, is a function."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Two ways to build, one way to compute",
  "vo": "That gives us two ways to build things. Abstraction: from an expression and a variable, make a function. {app} Application: put a function next to an argument. {beta} And one way to compute, called beta-reduction: a function applied to an argument becomes its body, with the argument in place of the variable. {examples} A function can ignore its input, it can take another function as its input, and ordinary maths still works inside."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "\"Application\" doesn't run anything",
  "vo": "Careful with one word. Here, a function is applied to seven. {word} But applying, in this sense, just means writing a function next to its argument. That builds a new expression, and nothing has happened yet. {turn} The answer, root seven, only appears when we reduce."
 },
 {
  "id": "F07",
  "ch": 1,
  "ti": "One argument at a time",
  "vo": "What about a function of two arguments, one that takes a pair? {curry} Take one argument at a time instead. The function takes x, and returns a function that takes y. {both} Give it three, and then five, and two reductions later you get three squared plus five. {one} Give it only three, and you get a function still waiting for y. This trick is called currying, after Haskell Curry, though Schönfinkel had the idea first."
 },
 {
  "id": "F08",
  "ch": 1,
  "ti": "A loose end",
  "vo": "Notice that nothing stops us writing x, applied to itself. {pin} For now, we'll treat it like any other expression. But remember it."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Throw away the numbers",
  "vo": "To study functions in their purest form, the lambda calculus throws away numbers, {fall} arithmetic, everything except functions themselves. {remain} What's left is variables, the two ways to build, and the one rule."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "The grammar",
  "vo": "Here is the entire language. A variable is a term. {cards} Two terms side by side make a term. And lambda, a variable, dot, a term, makes a term. {stamp} Nothing else is a term. {grammar} Written as a grammar, it's one line. {examples} Every term is built by one of those three steps, and the last step tells you what kind of term it is."
 },
 {
  "id": "F11",
  "ch": 2,
  "ti": "Meet the λ-calculus",
  "vo": "The lambda calculus was invented by Alonzo Church in the nineteen-thirties, as a foundation for mathematics, and to pin down exactly which functions can be computed. {note} Why the letter lambda? Even the historians aren't sure."
 },
 {
  "id": "F12",
  "ch": 2,
  "ti": "Terms are trees",
  "vo": "Every term has a shape, and it's a tree. Application nodes have two children, lambda nodes have one, and the variables are leaves. {sub} The pieces of a term, its subterms, are exactly the subtrees. {label} One catch: the x written inside a lambda node is a label, not a subterm. {hero} And here's a second tree, which we'll keep coming back to."
 },
 {
  "id": "F13",
  "ch": 2,
  "ti": "Fewer parentheses, and a trap",
  "vo": "Fully bracketed terms are hard to read, so there are four shortcuts. {r12} Drop the outer brackets, and let application group to the left. {r34} Application binds tighter than lambda, and nested lambdas merge into one. {trap} These save ink, but they're treacherous. Lambda y, y applied to x y, is all one function... not lambda y, y, applied to something. When in doubt, draw the tree."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "Same letter, different jobs",
  "vo": "Look at this term. The same letter, x, plays three different roles. {tags} The first x is free: nothing binds it. The x right after the lambda is binding. The x inside is bound, tied to that lambda. And y is free. {wires} From now on, every binder gets its own colour, and a wire to every variable it binds. Free variables are left dangling."
 },
 {
  "id": "F15",
  "ch": 3,
  "ti": "The root-path test",
  "vo": "On a tree, there's a simple test. {walk} From a variable, walk up toward the root. If you pass a lambda with the same name, the variable is bound. {free} If you reach the root without one, it's free. In our hero term, x and y are bound, and z and v are free."
 },
 {
  "id": "F16",
  "ch": 3,
  "ti": "Computing the free variables",
  "vo": "The same idea, as three rules. A variable is free in itself. The free variables of an application are those of both sides. And a lambda removes its own variable. {worked} For lambda x, x y, that leaves just y."
 },
 {
  "id": "F17",
  "ch": 3,
  "ti": "Closed terms",
  "vo": "A term with no free variables, no dangling wires, is called closed. {closed} Closed terms are also called combinators. These two are closed. This one isn't: its y is hanging loose."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "Names don't matter",
  "vo": "The name of an input is just a temporary label. Lambda x, x squared, and lambda u, u squared, are the same function. {rule} So we may rename a binder, together with every variable on its wire. That's called alpha-conversion."
 },
 {
  "id": "F19",
  "ch": 4,
  "ti": "Two ways renaming goes wrong",
  "vo": "But renaming has two conditions. First, the new name mustn't already be free inside. {fail1} Rename x to y in lambda x, y... and the loose y gets captured. A constant function has become the identity. {cond2} Second, the new name mustn't be a binder inside. {fail2} Rename x to y in lambda x, lambda y, x... and the inner lambda grabs it. \"Return the first input\" has become \"return the second\". Renaming must never change which binder a variable belongs to."
 },
 {
  "id": "F20",
  "ch": 4,
  "ti": "Pause and try",
  "vo": "Try one. Which of these mean the same as lambda x, x applied to lambda x, x? Pause, if you like. {reveal} Only the first. In the second, the inner function returns the outer input. And in the third, the last x isn't bound by anything."
 },
 {
  "id": "F21",
  "ch": 4,
  "ti": "Working modulo α",
  "vo": "Since renaming changes nothing, all of these are really one term. {one} We treat them as one and the same, and say we work modulo alpha. {conv} And we choose names to make life easy: every binder gets its own name, different from every free variable. This is called the Barendregt convention, and from here on, it means clashes simply can't happen."
 },
 {
  "id": "F22",
  "ch": 5,
  "ti": "Four clauses",
  "vo": "Beta-reduction needs substitution: putting N in place of x. Here it is, precisely. On x itself, you get N. {p2} On any other variable, nothing happens. {p3} On an application, substitute on both sides. {p4} And on a lambda, you go inside... but if the lambda's variable occurs free in N, rename it first. {note} The square-bracket notation isn't itself a term. It's an instruction, carried out until it disappears."
 },
 {
  "id": "F23",
  "ch": 5,
  "ti": "Capture",
  "vo": "Here's why that last rule matters. Substitute x y for x, in lambda y, y x. {naive} Do it naively, and the y you put in gets captured by the lambda y. It was free, and now it's bound. That changes the meaning. {rename} The fix: rename the binder first, to z. {graft} Then substitute. Now the y stays free, exactly as it should."
 },
 {
  "id": "F24",
  "ch": 5,
  "ti": "Order matters",
  "vo": "Doing two substitutions in a row? Order matters. Put y for x, then x for y, and you get x back. {belt2} Do them the other way round, and you get y. {lemma} There is a safe way to swap them: also substitute into N, and make sure L has no free x. {boring} The book skips the proof. Not hard, it says... but rather boring."
 },
 {
  "id": "F25",
  "ch": 6,
  "ti": "One step",
  "vo": "Now, computing. Wherever a lambda meets an argument, there's a redex: a reducible expression. {surgery} Reduce it: strip off the lambda, and drop the argument into every hole its variable left. {copies} If x appears twice, you get two copies. {inside} And a redex can sit anywhere, even deep inside a bigger term."
 },
 {
  "id": "F26",
  "ch": 6,
  "ti": "Two redexes, one destination",
  "vo": "Our hero term has two redexes. {r1} Reduce the outside one, and you get lambda y, y v, applied to z. {r2} Reduce the inside one instead, and you get lambda x, z x, applied to v. Different results. {meet} But take one more step on each, and they meet again: z v. Hold that thought."
 },
 {
  "id": "F27",
  "ch": 6,
  "ti": "The snake",
  "vo": "Remember the term that never finished? Call it omega. The whole thing is a redex. {body} Its body is x applied to x, and both x's get a copy of the argument. {again} Which gives you... omega, again."
 },
 {
  "id": "F28",
  "ch": 6,
  "ti": "Many steps, both directions",
  "vo": "Several steps in a row are written with a double-headed arrow. {zigzag} And if we allow steps in either direction, we get beta-equality: two terms are equal if a zigzag of steps connects them. {square} That sounds odd, but mathematicians calculate backwards all the time. Completing the square is exactly that."
 },
 {
  "id": "F29",
  "ch": 7,
  "ti": "What counts as an answer",
  "vo": "When a term has no redex left, it's in normal form. That's an answer, and z v is one. {omega} But some terms never get there. Omega only ever reduces to itself. {delta} And delta delta is worse: every step makes it bigger."
 },
 {
  "id": "F30",
  "ch": 7,
  "ti": "Choice matters",
  "vo": "Now look at lambda u, v, applied to omega. It has two redexes. {a} Reduce the outside first, and omega is simply thrown away: you get v, in one step. {b} But keep reducing omega, and you never finish. {table} So a term can have an answer, and still let you miss it. We call it weakly normalising if some path reaches an answer, and strongly normalising if every path does."
 },
 {
  "id": "F31",
  "ch": 7,
  "ti": "Church–Rosser",
  "vo": "Here's the big theorem. If a term can reduce to two different things... {close} those two can always be brought back together. It's called the Church-Rosser theorem, or confluence. {arith} It's what you expect from arithmetic: the order you work in shouldn't change the answer. {proof} In the lambda calculus, that's a theorem, and its proof is surprisingly hard."
 },
 {
  "id": "F32",
  "ch": 7,
  "ti": "Why the outcome is unique",
  "vo": "Confluence has a powerful consequence. Take any zigzag between two terms. {zip} It can be zipped up, diamond by diamond, {l} into a single point below both. {cards} So if a term has an answer, you can reach it just by computing forwards. And a term can't have two different answers. An answer, if there is one, is the answer. But notice that \"if\"."
 },
 {
  "id": "F33",
  "ch": 8,
  "ti": "Fixed points in ordinary maths",
  "vo": "A fixed point of a function is an input it leaves unchanged. Squaring has two: zero, and one. {succ} Adding one has none at all. Every number moves."
 },
 {
  "id": "F34",
  "ch": 8,
  "ti": "Every term has one",
  "vo": "In the lambda calculus, every term has a fixed point. And the proof takes one step. {build} Given any L, build this term M. It's a redex, and reducing it gives L, applied to M itself. {xx} The trick is x applied to x: the self-application we set aside earlier. {y} Package it up, and you get Curry's Y combinator, which finds a fixed point for anything. {plus} Even \"add one\" gets a fixed point, though it isn't a number. That's not how functions are supposed to behave."
 },
 {
  "id": "F35",
  "ch": 8,
  "ti": "Recursive equations come free",
  "vo": "That strange theorem has a useful consequence. Any equation where M appears on both sides has a solution. {recipe} Replace M on the right with a variable, wrap it in a lambda, and take the fixed point. {worked} For example: find an M where M x equals x M x. Take this L, apply Y, and you're done."
 },
 {
  "id": "F36",
  "ch": 8,
  "ti": "Numbers from nothing",
  "vo": "Without numbers, how do you count? You build numbers out of functions. Zero applies f no times, one applies it once, two applies it twice. {add} Addition is a function too. {chain} And adding one and one really does reduce, step by step, to two."
 },
 {
  "id": "F37",
  "ch": 8,
  "ti": "Booleans, and recursion",
  "vo": "True and false are functions as well. True picks the first of two things, false picks the second, so if-then-else is just application. {iszero} There's a test for zero, too. {fac} With multiplication and a predecessor, factorial becomes an equation with fac on both sides, and the fixed-point combinator solves it. {ledger} Numbers, branching, recursion: all of it, just functions. Into the ledger go recursion, in green... and fixed points everywhere, and self-application, in red."
 },
 {
  "id": "F38",
  "ch": 9,
  "ti": "The balance sheet",
  "vo": "Here's the book's own balance sheet. {good} We gained a clean account of functions, variable binding, rigorous substitution, calculation as equality, outcomes, confluence, unique answers, recursion through fixed points, and a language as powerful as any computer. {bad} And on the other side: functions can be applied to themselves, computations can run forever, and every function has a fixed point."
 },
 {
  "id": "F39",
  "ch": 9,
  "ti": "As powerful as any computer",
  "vo": "Church defined \"computable\" as definable in the lambda calculus. Turing defined it with his machines. {others} They turned out to capture exactly the same functions, and so did every other definition people tried. {thesis} The belief that this is the right notion of computable is called the Church-Turing thesis."
 },
 {
  "id": "F40",
  "ch": 9,
  "ti": "Neighbours and descendants",
  "vo": "A few neighbours. Combinatory logic gets by with just two combinators, K and S, and no variables at all. {bruijn} De Bruijn replaced names with numbers, so renaming disappears. {lisp} Lisp, in nineteen fifty-eight, turned the lambda calculus into a programming language. {strat} And since a term can have many redexes, a language needs a strategy. Always reducing the leftmost one is guaranteed to find the answer, if there is one. {reading} For more, the book points to Barendregt, and to Hindley and Seldin."
 },
 {
  "id": "F41",
  "ch": 10,
  "ti": "Types, as a filter",
  "vo": "The untyped lambda calculus is beautiful, and dangerously permissive. A function can eat itself, a calculation can run forever, and every function has a fixed point. {types} The fix is to add types: natural restrictions on which terms are allowed. {filter} Keep the good, and rule out the bad. {title} That's where the book goes next."
 }
];
