// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Any Type Will Do";
export const SLUG = "any-type-will-do";
export const CHAPTERS = ["Cold open","A quick refresher","Types as arguments","Lists","Letting Lean find the type","The toolkit: Option, pairs, sums, Unit, Empty","When Lean says no","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "One length for every list",
  "vo": "Here are three lists. Some prime numbers, a couple of words, and two true-or-false values. Each one has a different type. {s1} Now count them. Do you need three different length functions, one for each kind of entry? In Lean, you don't. One function handles all three. {s2} Four, two and two. The trick is that in Lean, a type can be passed to a function like any other argument. That one idea, and what it lets you build, is what this video is about."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title and road map",
  "vo": "Here's the plan. {s1} First, types as arguments: datatypes and functions that work for any type. {s2} Then lists, the most common example, and why a list is shaped like a number. {s3} Then how Lean works out type arguments for you, and what to do when it can't. {s4} Then a small toolkit every Lean program uses: Option instead of null, pairs, and sums. {s5} And finally, a few messages you'll meet when Lean says no."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Refresher: expressions and functions",
  "vo": "First, a quick refresher, so everything here stands on its own. In Lean, a program is an expression, and running it means evaluating it. {s1} You define names with def. Here, add-one takes a natural number, a Nat, and adds one. To evaluate add-one of seven, Lean replaces the call with the body, seven plus one, and then that with eight. {s2} Every function has a type. Add-one's is Nat arrow Nat. And every function takes one argument at a time: maximum, given three, hands back a new function, waiting for the second number."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Refresher: data from constructors",
  "vo": "Second: data. A structure bundles named fields into a brand-new type. A Point holds an x and a y, and its constructor, Point-dot-mk, just holds them, like a box with two slots. {s1} An inductive type offers a choice of constructors. The natural numbers are built from zero and succ, short for successor: one more than another number. So three is three succ beads on a zero cap. {s2} And you take data apart with match. The value drops through the first pattern it fits, and a name like k captures what's inside. That's all you need for what follows."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "Types take arguments",
  "vo": "Start with something familiar. In Lean, types can take arguments. List Nat is a list of natural numbers, List String a list of strings, and List of List Point a list of lists of points. {s1} If you've used C-sharp or Java, that's List of Nat in angle brackets. Lean just uses a space, the same way it passes an argument to a function. {s2} In functional programming, this is what polymorphism means: datatypes and definitions that take types as arguments. It's not the object-oriented sense, of subclasses overriding their parent's behavior. Here, polymorphism always means types as arguments."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "A point of any type",
  "vo": "Here's a point that works for any type. A plain Point insists its coordinates are Floats. But nothing about points needs that. P-Point takes a type, named alpha, and uses it for both fields. Greek letters are the custom for type arguments. {s1} Give it Nat, and alpha is replaced by Nat everywhere: both fields become Nats. Nat-origin is a P-Point of Nat with both coordinates zero. {s2} And what's the type of a type? It's called Type. Nat, List String and P-Point Int all have type Type. Types are ordinary values, so passing one needs no special syntax."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "A function that takes a type",
  "vo": "Functions can take types too. Replace-X swaps out the x coordinate of a P-Point. To work for points of any type, its first argument is the type itself, alpha. {s1} The later arguments mention alpha: the point is a P-Point of alpha, and the new x is an alpha. Whatever type comes first, the rest must agree with it. {s2} Ask Lean for its type with hash-check, and you'll see the first argument named inside the type: alpha, of type Type, then arrow P-Point alpha, arrow alpha, arrow P-Point alpha. The later parts refer back to that name."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Substitution, one level up",
  "vo": "Watch what happens as you supply the arguments one at a time. {s1} Give replace-X the type Nat, and every alpha in the rest of its type becomes Nat. It's exactly how a function call works: the argument's name is replaced by its value, only this time in the type. {s2} Give it nat-origin, and what's left is a function from Nat to a P-Point of Nat. {s3} Give it five, and you have a P-Point of Nat. {s4} And evaluating it works as usual: x is five, y is still zero. A type argument doesn't get in the way of running the code."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Types that depend on values",
  "vo": "Type arguments are named, so later types can refer to them. But nothing says only types can be named. Here's a type with two values, positive and negative. {s1} Pos-or-neg-three takes a sign, and its return type is computed by a match on that sign: Nat for positive, Int for negative. The body matches on the same sign: three as a Nat, or minus three as an Int. The two matches move in lockstep. {s2} A type that depends on a value. That's what the phrase dependent types means, and it's the most unusual thing about Lean."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Evaluating in the type, too",
  "vo": "Here's how that evaluates. Apply pos-or-neg-three to positive. On the left, the expression. On the right, its type, which mentions the very same sign. {s1} First, the function's name is replaced by its body: a match on the sign. {s2} Now both matches can be decided at once. The sign is positive, so the value becomes three, as a Nat, and the type becomes Nat. {s3} Three, of type Nat. Evaluation happens in the expression and in its type, by the same rules."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Lists, in square brackets",
  "vo": "Lean's standard list is written in square brackets. Primes-under-ten is the list two, three, five, seven: a List of Nat. {s1} Behind the brackets, List is an inductive type, and like P-Point, it takes a type argument: alpha, the type of its entries. The real library definition differs slightly, but this is the idea. {s2} It has two constructors. Nil is the empty list. Cons takes an entry, called the head, and another list, called the tail, and puts the head in front."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Behind the brackets: a chain of cons cells",
  "vo": "Written out with its constructors, the same list looks like this: cons two, onto cons three, onto cons five, onto cons seven, onto nil. {s1} Picture each cons as a cell with two slots: an entry, and an arrow to the rest of the list. The chain ends at nil. {s2} A list with n entries has exactly n cons cells, and the last one points at nil. The two definitions are completely equivalent. The brackets are just much easier to read."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "A list is a number with luggage",
  "vo": "Here's a useful way to see a list. Remember the natural numbers: a string of succ beads on a zero cap. Two is two beads. {s1} A list is the same shape with luggage. Every cons is a bead with an entry hanging off it, and nil is the cap. A list is a number with luggage. {s2} So finding a list's length means dropping the luggage: replace each cons with a succ, and nil with zero. {s3} For the list sourdough, bread: unfold the brackets, turn the first cons into a succ, then the second, and nil into zero. Two succs on zero is two."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "Functions follow the shape of the data",
  "vo": "Here's length as a function. It takes the entry type alpha, and a list of alphas, called exes. It's polymorphic, because it takes a type, and recursive, because it calls itself. {s1} Notice the shape. The list type has two constructors, so the match has two arms: nil gives zero, and cons gives succ of the length of the tail. Recursive data leads to recursive functions, and polymorphic data to polymorphic ones. {s2} Lean lets you write the patterns the way lists are written: empty brackets for nil, and a double colon, read cons, between head and tail. {s3} And names like exes and whys are plurals: lists of x's and y's."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Let Lean work out the type",
  "vo": "Passing the type every time is bureaucratic. In replace-X Nat nat-origin five, the Nat is already decided by nat-origin: it's a P-Point of Nat. The same goes for String in length String sourdough bread. {s1} So Lean lets you make an argument implicit: wrap it in curly braces instead of parentheses. Now alpha isn't written at the call. {s2} Lean fills it in itself, by looking at the types of the arguments you did give. Nat-origin's type tag says P-Point Nat, so alpha must be Nat. The answer is the same as before."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "Implicitly, and by name",
  "vo": "Length works the same way. With alpha in curly braces, the recursive call is just length of whys, and you can apply it straight to primes-under-ten. {s1} Four. The standard library calls this function List-dot-length, so the dot notation you'd use for a structure's fields works too: primes-under-ten dot length, also four. {s2} Sometimes Lean can't work out an implicit argument, or you want to fix it yourself. Then give it by name, in parentheses, with colon-equals. List-dot-length with alpha set to Int is a function from lists of integers to Nat."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "When there's nothing to look at",
  "vo": "Here's a case where inference fails. Head-question-mark asks for the first entry of a list, if it has one. Try it on the empty list. {s1} Lean replies with two errors. It doesn't know how to synthesize the implicit argument alpha: once for head-question-mark, and once for the empty list itself. The empty list has no entries, so there's nothing to read the type from. {s2} The question-mark-m-three in the messages is a metavariable: an unknown part of the program. Both messages use the same one, so Lean knows the two unknowns are the same type. It just doesn't know which type."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "Telling Lean the type",
  "vo": "The fix is to give Lean the missing piece. {s1} Name the implicit argument: head-question-mark with alpha set to Int. Now both unknowns are solved at once, and the answer is none: an empty list has no first entry. {s2} Or annotate the list itself: the empty list, as a List of Int. Same answer. {s3} A rule of thumb worth keeping: when an error mentions a metavariable, Lean is missing a type, and an annotation usually fixes it."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "Option, instead of null",
  "vo": "Many languages mark a missing value with null. Lean doesn't. Instead, the standard library has a type called Option, which wraps another type with a way to say nothing's there. Some holds a value. None holds nothing. {s1} An Option Int is a different type from Int, so you can't use one where an Int is expected. You have to look inside first, and decide what to do about none. {s2} That means the type checker won't let you forget the check for a missing value. A nullable type in C-sharp or Kotlin does something similar, with one important difference."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "Options nest",
  "vo": "Here's that difference. Options nest. An Option of Option Int has three kinds of value: none; some none, a box holding an empty box; and some of some three-sixty. {s1} Kotlin's nullable types don't nest that way. A doubly nullable type is the same as a singly nullable one, so the inner layer simply disappears. {s2} It rarely matters in practice. But when you need to tell 'there was no answer' apart from 'the answer was nothing', the extra layer is there."
 },
 {
  "id": "F21",
  "ch": 5,
  "ti": "head?, head!, headD and head",
  "vo": "Head-question-mark is written with a match: the empty list gives none, and a cons gives some of its head. On primes-under-ten, that's some two. {s1} The underscore in the second pattern matches anything without giving it a name. It says, clearly, that the tail is ignored. {s2} Lean names operations that might fail as a family. Head-question-mark returns an Option. Head-bang crashes on an empty list. Head-D takes a default to return instead. And plain head asks you for evidence that the list isn't empty. {s3} The question mark and the exclamation mark are simply part of the names."
 },
 {
  "id": "F22",
  "ch": 5,
  "ti": "Pairs: Prod",
  "vo": "Next, pairs. Prod, short for product, joins two values of possibly different types: a first and a second. It's a structure with two type arguments, alpha and beta. {s1} Pairs are so common they get special notation. The type is written alpha cross beta, like a Cartesian product, and a pair is written in parentheses: five the string, and five the number. {s2} Both notations nest to the right: a triple is really a pair whose second half is another pair. {s3} For ideas in your own program, a structure with good field names is usually clearer. Pairs are for generic code, and for tiny jobs."
 },
 {
  "id": "F23",
  "ch": 5,
  "ti": "Choices: Sum",
  "vo": "If a product is this and that, a sum is this or that. A Sum of alpha and beta is either in-L applied to an alpha, or in-R applied to a beta: left injection, and right injection. It's written alpha, circled plus, beta. {s1} Say a pet's name is either a dog's name or a cat's name. Both are strings, so pet-name is String, circled plus, String: in-L for dogs, in-R for cats. Here are five pets. {s2} Each name carries which side it's on. Spot, Fifi and Rex are dogs; Tiger and Floof are cats. In a real program, a custom type with constructors named dog and cat would read better."
 },
 {
  "id": "F24",
  "ch": 5,
  "ti": "Counting the dogs",
  "vo": "To count the dogs, match on the list. The empty list has no dogs. If the first name is an in-L, a dog, count the rest and add one. If it's an in-R, a cat, just count the rest. The underscores ignore the names themselves. {s1} Down the list: Spot, one. Tiger, skip. Fifi, two. Rex, three. Floof, skip. {s2} Three dogs. One detail in the code: how-many-dogs more-pets plus one means count the rest, then add one. Function calls bind more tightly than operators like plus."
 },
 {
  "id": "F25",
  "ch": 5,
  "ti": "Unit, and Empty",
  "vo": "Two small types finish the kit. Unit has exactly one constructor, unit, with no arguments, so it has exactly one value, written as empty parentheses. {s1} On its own, that's not much. But in polymorphic code it's a placeholder. This arithmetic-expression type is annotated at every node. Expressions from a parser might carry source positions. Expressions built by hand have none to give, so their annotation type is Unit. {s2} It also plays the part of void in C: a function can return a Unit, meaning nothing interesting. {s3} Empty goes further: no constructors at all, so no values. It marks code that can never be reached."
 },
 {
  "id": "F26",
  "ch": 5,
  "ti": "Why \"sum\" and \"product\"?",
  "vo": "Why are they called sums and products? Count the values. Bool has two, true and false. Unit has one. {s1} A pair of a Bool and a Unit picks one of each: true with unit, or false with unit. Two values: two times one. {s2} A sum of Bool and Unit is either a Bool on the left or a Unit on the right: in-L true, in-L false, or in-R unit. Three values: two plus one. {s3} In general, for types with finitely many values: if alpha has n and beta has k, the product has n times k values, and the sum has n plus k."
 },
 {
  "id": "F27",
  "ch": 5,
  "ti": "Your turn: count them",
  "vo": "Now try one yourself. Here are two more types, each built from two Bools. {s1} How many values does each one have? <gap 4> {s2} Four, and four. The pair picks true or false twice: two times two. The sum picks a side, then true or false: two plus two. The same number, for different reasons."
 },
 {
  "id": "F28",
  "ch": 6,
  "ti": "A type with no printer",
  "vo": "When Lean says no, the message usually teaches you something. Here are a few you'll meet with datatypes. A type of wood-splitting tools: axe, maul and froe. Evaluate one, and Lean prints it. {s1} But put all three in a list and evaluate that, and Lean can't. To show a list, it needs display code for the entries, and there isn't any yet. {s2} Add deriving Repper to the definition, and Lean writes the display code when the type is defined. Now a list of firewood prints fine."
 },
 {
  "id": "F29",
  "ch": 6,
  "ti": "Forgetting a type argument",
  "vo": "Here's a confusing one. In this definition, the constructor's type ends with My-Type. But My-Type takes an argument, alpha, and it's missing. {s1} Lean says it expected a type, and got My-Type, whose own type is Type arrow Type. That's a template with an empty socket: a function from types to types, not yet a type itself. {s2} Fill the socket, My-Type alpha, and the definition is accepted. The same message appears anywhere you forget a type argument: for example, in a definition's signature."
 },
 {
  "id": "F30",
  "ch": 6,
  "ti": "Two refusals that protect the logic",
  "vo": "Two last refusals, both about what a constructor may take. {s1} A constructor that takes any type as an argument is rejected, with a message about universe levels. The practical fix: make the type an argument of the whole datatype, My-Type alpha, instead of an argument of the constructor. {s2} And a constructor can't take a function that consumes the very type being defined. Allowing that would let you encode functions that never finish, and that would undermine Lean's logic, the part it uses for proofs."
 },
 {
  "id": "F31",
  "ch": 7,
  "ti": "In short",
  "vo": "So, in short. {s1} Types are values in Lean, so a datatype or a function can take one as an argument, and the rest of its type can mention it. {s2} A list is a number with luggage, and functions follow the shape of their data: one arm per constructor, recursive where the type is. {s3} Curly braces let Lean work out type arguments for you. When it can't, a metavariable in the message tells you to add a type. {s4} And the standard kit: Option instead of null, products for this and that, sums for this or that, Unit for nothing much, and Empty for nothing at all."
 },
 {
  "id": "F32",
  "ch": 7,
  "ti": "Title card",
  "vo": "One definition, written once. {s1} Any type will do."
 }
];
