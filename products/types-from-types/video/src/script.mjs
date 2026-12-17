// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Types From Types";
export const SLUG = "types-from-types";
export const CHAPTERS = ["Cold open","Simple types in ninety seconds","Type constructors","Kinds","The tower","No type without a derivation","Weakening","Forming types, on two floors","Shortened derivations","The conversion rule","What carries over","The wider world","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "One shape, many types",
  "vo": "These three types have the same shape. {template} Something, arrow, the same something. {list} If you've written generic code, you've met this idea. List of T is a type for every T, but List on its own isn't a type: nothing is just a List. Give it a type, and out comes one. {machine} So here's a machine for this shape. Feed it beta, and beta to beta rolls out. {more} Feed it gamma, and you get gamma to gamma. A function that takes a type and returns a type: a type constructor."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Three questions",
  "vo": "Ordinary functions are terms that depend on terms. {light} Type constructors are types that depend on types. {questions} And letting types compute raises three questions. If a machine makes types, what is its type? Once types can be built in endless ways, who checks that a type is well formed? And when a type computes to another, is it the same type? {answer} Answering them takes a tower of levels, and seven rules."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Terms, types, judgements",
  "vo": "First, a quick recap of simple types. Types are built from type variables with one arrow: alpha to beta is the type of functions from alpha to beta. {terms} Terms are variables, applications, and functions, and every function says the type of its input. {judgement} A judgement says: in this context, this term has this type. The context lists the types of the free variables."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Three rules, and flags",
  "vo": "Three rules. The variable rule: a variable has the type its declaration says. {appl} The application rule: a function from A to B, applied to an A, gives a B. {abst} The abstraction rule: if M has type B assuming x has type A, then lambda x, M is a function from A to B, and the assumption moves into the lambda. {flags} Derivations are written with flags: each declaration is a flag, and its pole runs down beside every line that may use it."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Computing, and a fixed set of types",
  "vo": "Computing is beta-reduction: feed a function an argument, and the argument flows into every x. {same} Subject Reduction says computing never changes a type: both sides here have type beta. {fixed} And one more thing, easy to miss. In simple types, the set of types is fixed in advance. Any arrow expression is a type, no questions asked. {grid} Here, terms depend only on terms. Remember that fixed set of types. It's about to stop being true."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "A function that returns a type",
  "vo": "Take the type alpha to alpha, and abstract over alpha. The result, lambda alpha, alpha to alpha, isn't a type: nothing has it as its type. It's a machine that makes types. {beta} Feed it beta and compute: beta flows into both alphas, and you get beta to beta. {gamma} Feed it gamma, and you get gamma to gamma. {arrow} Feed it a whole arrow type, gamma to beta, and you get that type, arrow itself. {level} It's ordinary beta-reduction, one level up."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "More inputs",
  "vo": "Machines can take more than one type. This one takes two, alpha and beta, and builds the function type between them. {feed} Feed it nat and bool, and out comes nat to bool. {map} Two type parameters, like a map from keys to values."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "What type does a machine have?",
  "vo": "So what is the type of a machine? Alpha is a type: alpha has type star. And alpha to alpha is a type too. {so} So lambda alpha, alpha to alpha takes something of type star, and returns something of type star. Its type is star to star. {two} The two-input machine has type star, to star to star. {super} Star was the type of all types. Now we need more super-types like it. Star to star is the type of a machine that turns one type into another."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Kinds",
  "vo": "These super-types are called kinds. A kind is either star, or an arrow between kinds. {right} They group to the right, just like arrow types: star to star to star means star, to star to star. {gallery} Here are a few. Star. Star to star. Star to star to star. And kinds with a star to star on the left, for machines that take machines. {types} Kinds are the types of type constructors."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Variables that are machines",
  "vo": "If kinds are types of a sort, there can be variables of any kind. Here, alpha has kind star to star: an unknown machine. {apply} Apply it to gamma, a type, and you get a type. {abstract} Now abstract over the machine itself. Its hopper takes a machine, and its kind is: star to star, to star. {feed} Feed it the simplest machine there is, the identity on types, and it computes to gamma. {through} And this one passes a machine straight through. In Haskell, this is how you write code that works for any container: lists, optional values, trees. The container itself is the parameter."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Twice, on types",
  "vo": "Here's a machine that takes a type and a machine, and runs the machine twice. Its kind is star, to star to star, to star. {feed} Feed it nat and List, and out comes a list of lists of numbers. {identity} Feed it the identity machine instead, and you get nat back: running it twice changes nothing."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "A type for the kinds",
  "vo": "And what is the type of star to star? One more symbol: box, the type of all kinds. Star has type box, and so does every other kind. {sorts} Star and box are called the sorts, and the letter s will stand for either one. {tower} So now there are four levels: terms, then types and type constructors, then kinds, then box alone. {chain} A judgement climbs one floor per colon: a term, its type, star, box. A machine like List starts one floor up. {none} Nothing has type List. Only List of something."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "The roof",
  "vo": "Is there a floor above box? No. No judgement ever gives box a type, and so nothing like M to box is ever a kind either. {why} The reason is short: every rule concludes something about star, a variable, an arrow, an application or a lambda, or passes along a subject it already had. None of them is box. {roof} Four floors, and a roof."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Pause and try: what kind?",
  "vo": "Your turn. What is the kind of each of these? The first passes a machine through. The second is the twice machine. And the third is itself a kind. {pause} Pause the video, and work them out. <gap 3> {first} The first: star to star, to star to star. {second} The second: star, to star to star, to star. {third} And the third is a kind, so its type is box."
 },
 {
  "id": "F15",
  "ch": 5,
  "ti": "The list of types is gone",
  "vo": "In simple types, the types were a fixed set, handed in from outside. {junk} Now types are built by computing, and junk is easy to write. This expression feeds a machine into a hopper that wants a type. It looks like a type. It isn't. {principle} So from here on, nothing is a type just because it looks like one. Something is a type only if the rules derive that it has type star, {kinds} and a kind only if they derive that it has type box. The system checks its own types, with the same kind of judgement it uses for terms."
 },
 {
  "id": "F16",
  "ch": 5,
  "ti": "(sort) and the new (var)",
  "vo": "Two rules start everything. The sort rule is the one axiom: in the empty context, star has type box. {var} The new variable rule says: if A has type s, a sort, you may add x of type A to the context, and then x has type A. So a declaration only goes on the shelf once its type has been shown to be a type or a kind. {box} And it does double duty. With s as box, it declares type variables: alpha of type star, or beta of kind star to star. {star} With s as star, it declares term variables: x of type alpha."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "A first derivation, and three that fail",
  "vo": "Here's a first derivation. Star has type box, so we may declare alpha, a type. Alpha is a type, so we may declare x of type alpha. {flags} The same three lines, as flags. {fail} But this rule only ever derives the last declaration. In the context alpha, x, we can't even say that alpha is a type. Nor in the context alpha, beta. And here's a puzzle: in the context alpha, beta, beta is a type. Beta is the last declaration, and it still fails. {puzzle} Pause, and think about why. <gap 3> {reveal} To declare beta, the variable rule needs star to have type box, in the context alpha. And the sort rule only works in the empty context."
 },
 {
  "id": "F18",
  "ch": 6,
  "ti": "Weakening",
  "vo": "The fix is called weakening. If you've derived that A has type B in some context, and C is a well-formed type or kind there, then you may add x of type C to the end of the context, and A still has type B. {keep} What you know stays true when you assume more, as long as the new assumption makes sense. {thin} Adding at the end is enough: inserting a declaration anywhere else follows from it."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "The four puzzles, solved",
  "vo": "Now the puzzles fall one by one. {p1} Alpha is a type in the context alpha, x: weaken line two by line two itself, used once as what we know, and once to check that alpha is well formed. {p4} Star has type box in the context alpha: weaken the sort axiom by itself. {p2} With that, alpha is a type in the context alpha, beta. {p3} And beta is a type there too: the variable rule finally has its premiss. {seven} Everything is derivable. But look at the trees: the very first line gets written out seven times."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "Trees vs flags",
  "vo": "Here are the same results as one flag derivation. Each fact is written once, and later lines just point back at it. {count} The first line appears once instead of seven times, and line two, written once, is used four times. Trees repeat themselves. Flags don't."
 },
 {
  "id": "F21",
  "ch": 7,
  "ti": "(form)",
  "vo": "Now that types must be derived, we need a rule to build them. The formation rule: if A and B both have sort s, so does A to B. {type} With s as star, it builds arrow types: alpha to beta is a type, from lines six and seven. {kind} With s as box, it builds arrow kinds: star to star is a kind. One rule, for arrow types and arrow kinds. Same move, one floor apart."
 },
 {
  "id": "F22",
  "ch": 7,
  "ti": "(appl) and (abst), on two floors",
  "vo": "Application stays as it was. {abst} Abstraction gains a second premiss: the function type it hands out, A to B, must itself be well formed. {floors} And both rules work on two floors. With s as star, they build ordinary functions on terms. With s as box, the same rules build type constructors, like the machine that takes a machine. {missing} One thing is missing on purpose. In this system, no term takes a type as input. Its functions on types live entirely on the type floor."
 },
 {
  "id": "F23",
  "ch": 7,
  "ti": "Typing a type computation",
  "vo": "Let's type a type computation. In the context beta, a type, what is lambda alpha, alpha to alpha, applied to beta? {build} First build the machine. Alpha to alpha is a type, by formation. Star to star is a kind, by formation on the box floor. So by abstraction, the machine has kind star to star. {feed} Beta is a type, so by application, the whole expression has kind star. {other} And beta to beta, what it computes to, is a type too. {same} Both sides of the reduction have the same kind: Subject Reduction, one floor up."
 },
 {
  "id": "F24",
  "ch": 8,
  "ti": "Most of it is bookkeeping",
  "vo": "Derivations like these are mostly bookkeeping. Just to establish that alpha to beta is a type, the full tree needs five other judgements, and every one of them is obvious. {routine} The routine steps are always the same: the sort, variable and weakening rules, the formation rule, and the second premiss of abstraction. All they do is check that something is well formed."
 },
 {
  "id": "F25",
  "ch": 8,
  "ti": "Skip the obvious",
  "vo": "So we skip them. Here's the full derivation of our type computation. {short} Shortened, it's two flags and three lines: alpha to alpha is a type, so the machine has kind star to star, so the application has kind star. Abstraction is cited with its first premiss only. {computer} It's less precise, and that's a real cost. But people make mistakes in long, boring stretches, and a computer can fill in every skipped step. Write the interesting steps, and let a machine check the rest."
 },
 {
  "id": "F26",
  "ch": 9,
  "ti": "The surprise",
  "vo": "Now, a surprise. Declare beta, a type, and x of type lambda alpha, alpha to alpha, applied to beta. By the variable rule, x has that type. {computes} And that type computes to beta to beta. So surely, x has type beta to beta? {fails} It doesn't. Not with these rules. No rule ever changes a type by computing it. Everyone can see that the type computes to beta to beta. The rules can't."
 },
 {
  "id": "F27",
  "ch": 9,
  "ti": "(conv)",
  "vo": "So we add a rule: conversion. If A has type B, and B prime is a well-formed type or kind, and B and B prime are beta-equal, then A has type B prime. {instance} With it, x has type beta to beta, at last. {back} And it works in both directions. A function of type alpha to alpha also has type lambda beta, beta to beta, applied to alpha: the unreduced form."
 },
 {
  "id": "F28",
  "ch": 9,
  "ti": "Why check B′?",
  "vo": "Why does conversion check that B prime is well formed? B already is, and they're equal. {junk} But equal up to computing isn't enough. Beta to gamma equals lambda alpha, beta to gamma, applied to anything at all, because alpha isn't used. Apply it to y, a term. The machine wants a type, and gets a term: junk. Yet it computes to a perfectly good type. {check} So conversion insists on its second premiss. In shortened derivations, we skip that check when B prime is obviously fine."
 },
 {
  "id": "F29",
  "ch": 9,
  "ti": "Three panels",
  "vo": "Three ideas, side by side. Subject Reduction is a theorem: compute the subject, and the type stays. {typered} Type Reduction goes the other way: compute the type, and the subject keeps it. That one isn't provable without a new rule; it's a special case of conversion. {conv} And conversion itself lets you swap a type for any well-formed type it's beta-equal to. {summary} Computing the subject never needed a new rule. Computing the type did."
 },
 {
  "id": "F30",
  "ch": 10,
  "ti": "The Rule Wall, complete",
  "vo": "Here is the whole system: seven rules. The sort axiom. The variable rule and weakening, which build contexts. Formation, which builds types and kinds. Application and abstraction. And conversion. {sorts} Five of them mention a sort, and so work on two floors at once. Application works on both floors without needing one."
 },
 {
  "id": "F31",
  "ch": 10,
  "ti": "Unique, up to conversion",
  "vo": "Most of the guarantees of simple types survive: computing preserves types, results don't depend on the order of computing, and every computation ends. {unique} One changes. A term no longer has exactly one type. Any two types of the same term are beta-equal. {example} Here, x has type lambda alpha, alpha to alpha, applied to beta, and also beta to beta. A term has one type, up to computing."
 },
 {
  "id": "F32",
  "ch": 11,
  "ti": "System Fω",
  "vo": "Types depending on types first appeared in Jean-Yves Girard's thesis in nineteen seventy-two, combined with polymorphism, where terms take types as inputs. He called the result System F omega. The functions on numbers it can define are exactly those that higher-order arithmetic can prove total. {grid} On its own, lambda omega is mostly a stepping stone. Put it together with polymorphism, and three of the four cells light up."
 },
 {
  "id": "F33",
  "ch": 11,
  "ti": "In real languages",
  "vo": "You can see kinds in real languages. Haskell writes the kind of the list constructor as star to star, and Either, which takes two types, as star to star to star. {length} A length function needs both ideas at once: for every type alpha, a list of alpha gives a number. The for every comes from polymorphism. The list of alpha comes from type constructors. {scala} And some languages, like Haskell and Scala, let you take List itself as a parameter."
 },
 {
  "id": "F34",
  "ch": 11,
  "ti": "Mini ID card",
  "vo": "In short: lambda omega. Types that depend on types. New: type constructors, kinds, and box. Seven rules, most of them working on two floors. And it keeps the guarantees, with types unique up to conversion."
 },
 {
  "id": "F35",
  "ch": 12,
  "ti": "Types from types",
  "vo": "Let types take types as inputs, and you get type constructors. {recap} They need kinds, and kinds need a box. Types are no longer handed in from outside: the system derives them, with rules that work on two floors at once. And because types can compute, one more rule says that a type and what it computes to are the same. {last} Terms on terms, terms on types, types on types. One combination is left: a type that depends on a term. {title} That's where type theory goes next."
 }
];
