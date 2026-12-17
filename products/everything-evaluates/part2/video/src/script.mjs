// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Build It, Take It Apart";
export const SLUG = "build-it-take-it-apart";
export const CHAPTERS = ["Cold open","A quick refresher","Structures","Inductive types","Pattern matching","Recursion and termination","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Build it, take it apart",
  "vo": "Two numbers: four point three, and three point four. {s1} Snap them together and you have a single value, a point, built by its constructor. {s2} To get the numbers back out, you hold up a stencil of the same shape, and each slot hands over what's inside. {s3} That's how data works in Lean. You build values out of constructors, and you take them apart by matching their shape. This video is about both halves."
 },
 {
  "id": "F02",
  "ch": 1,
  "ti": "A quick refresher",
  "vo": "First, a quick refresher. {s1} In Lean, a program is an expression, and running it means evaluating it. Write hash-eval in front of one, and Lean shows the value. {s2} A function is applied by writing its arguments after it, separated by spaces, with no parentheses or commas. {s3} The def keyword gives a name to a value, or to a function. {s4} And every expression has a type, functions included. add-one takes a Nat and gives back a Nat, so its type is Nat arrow Nat."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Build It, Take It Apart",
  "vo": "Here's the plan. {s1} First, structures: how to bundle several values into one new type. {s2} Then inductive types, for values that come in one of several shapes, including shapes that contain smaller copies of themselves. {s3} Then pattern matching, the one tool for taking all of them apart. {s4} And finally recursion: functions that follow the shape of the data, and why Lean insists that they stop."
 },
 {
  "id": "F04",
  "ch": 2,
  "ti": "Concepts that come in parts",
  "vo": "Most programs start by finding the ideas in a problem and giving each one a shape in code. Often an idea is made of smaller parts. {s1} A point on a plane, for example, is an x and a y: two floating-point numbers. {s2} But a point can also be described by a distance and an angle, which is two floating-point numbers as well. {s3} The data look the same, but they mean different things, and mixing them up would be a bug. Lean's answer is the structure: a bundle of named parts that becomes a brand-new type, never confused with any other."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "Floats",
  "vo": "The parts of a point will be floating-point numbers, so a quick word about those. Lean's floating-point type is called Float, and any number written with a decimal point is a Float: one point two, a long negative number, zero point zero. {s1} Leave out the decimal point, though, and plain zero is a Nat, a natural number. {s2} If you want a Float there, say so with a type annotation: zero, colon, Float."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Declaring a structure",
  "vo": "Here's how a point is declared. The keyword structure, the name Point, and then its fields: x, a Float, and y, a Float. That's a new type. {s1} To make a value of it, give every field a value inside curly braces. The origin is x zero, y zero. {s2} Evaluate origin, and Lean shows it back in the same curly-brace form. {s3} And to read a single field, use a dot, just as in C, Python or JavaScript. origin-dot-x is zero."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Functions on points",
  "vo": "Functions can take structures as arguments. Adding two points means adding their coordinates: the new x is p-one's x plus p-two's x, and the same for y. The result is built with curly braces, just like origin. {s1} So one point five, thirty-two, plus minus eight, zero point two, adds slot by slot. {s2} Evaluate it, and Lean gives minus six point five, thirty-two point two."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "The distance between two points",
  "vo": "Here's a second function: the distance between two points. Take the differences in x and in y, square them, add them, and take the square root. {s1} From one, two to five, minus one, the x difference is four and the y difference is three. {s2} So the distance is five, a three-four-five triangle, and Lean agrees: five point zero."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Same field names, which structure?",
  "vo": "Different structures can share field names. A three-dimensional point also has an x and a y, plus a z. {s1} So curly braces on their own aren't always enough. Check x zero, y zero with nothing else around it, and Lean refuses: the expected type is not known. It doesn't know which structure you mean. {s2} The fix is to say which. Add a type annotation around the braces, or, more briefly, put colon Point inside them, after the last field."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Updating means copying",
  "vo": "Now suppose you want to set a point's x to zero. In most languages that means overwriting memory. In Lean it means making a fresh point, with the new x and everything else copied from the old one. You could write that out in full: x is zero, y is p's y. {s1} But that's fragile. Add a field to the structure and every update like this breaks. With several fields of the same type, it's easy to copy one into the wrong place. And it's long-winded. {s2} So Lean has a shorthand. Write the old value, then the keyword with, then only the fields that change."
 },
 {
  "id": "F11",
  "ch": 2,
  "ti": "The original stays put",
  "vo": "Here's what that means in practice. Take a point, four-and-three, with x four point three and y three point four. {s1} Applying zero-x doesn't touch it. It builds a new point: a fresh zero for x, and for y, a reference to the very same three point four. Nothing is overwritten. {s2} Evaluate the original, then zero-x of it, then the original again, and the original hasn't changed. Since old values never change, you can always reason about a new value in terms of the old one."
 },
 {
  "id": "F12",
  "ch": 2,
  "ti": "Constructors just hold data",
  "vo": "Every structure has a constructor, but the word means something different here. {s1} In Java or C sharp, a constructor is code that runs when an object is made. It can check its arguments and reject bad ones. {s2} A Lean constructor runs no code at all. It just gathers the data into the new value. By default, Point's constructor is called Point-dot-mk, and you can call it directly, though the curly braces are the usual style. {s3} It's an ordinary function: two Floats in, a Point out. {s4} And if you'd like a different name, write it, followed by two colons, at the top of the structure."
 },
 {
  "id": "F13",
  "ch": 2,
  "ti": "Accessors",
  "vo": "Alongside the constructor, every field gets an accessor function with the field's name. Point-dot-x takes a Point and returns a Float, and so does Point-dot-y. {s1} Hand Point-dot-x a point, and out comes its x. {s2} In fact, the dot you wrote earlier is just a shorter way to call it. origin-dot-x and Point-dot-x origin are the same call, and both give zero."
 },
 {
  "id": "F14",
  "ch": 2,
  "ti": "Dot notation, in general",
  "vo": "That dot works for much more than fields. Here's the general rule. Write a target, a dot, a function name and some arguments. Lean looks up the function in the namespace of the target's type, and passes the target in as the first argument of that type. {s1} So a string can call String-dot-append with a dot, even though append isn't a field. {s2} The first argument of that type isn't always the first argument. modify-Both takes a function first and then a point, but you can still write four-and-three, dot, modify-Both, Float-dot-floor. The point slides into the second slot, because that's the first one that expects a Point. {s3} And both coordinates are rounded down: four and three."
 },
 {
  "id": "F15",
  "ch": 2,
  "ti": "Your turn: which names?",
  "vo": "Time to try it yourself. Here's a structure for books. Its constructor has been renamed make-Book, and it has three fields: a title, an author and a price. {s1} Which names does this declaration create, and what are their types? <gap 4> {s2} Five names. Book itself, a new type. Book-dot-make-Book, the constructor, which takes two strings and a Float and gives back a Book. And three accessors: title and author, each from a Book to a String, and price, from a Book to a Float."
 },
 {
  "id": "F16",
  "ch": 3,
  "ti": "When a structure isn't enough",
  "vo": "Structures put several things together. But plenty of ideas don't look like that. {s1} Some are choices. A user who can open a document is its owner, or an editor, or a reader. A calculator's operator is plus, or minus, or times. {s2} Others have no fixed size: a list can always be one item longer, a tree can always grow another branch, and an arithmetic expression can contain other expressions. {s3} A structure is an and: this field and that field. These need an or. Types with a choice of shapes are called sum types, and structures are product types. {s4} When the choices can also contain smaller values of the same type, you have an inductive type. And you take them apart by pattern matching, with recursive functions."
 },
 {
  "id": "F17",
  "ch": 3,
  "ti": "Bool is an inductive type",
  "vo": "Many of Lean's built-in types are inductive types, defined in the standard library. Bool is one. The first line names the new type, and each line after it, starting with a bar, describes a constructor. {s1} Bool has two: false and true, and neither takes any arguments, so each value is an empty box with a name on it. {s2} The constructor names live in Bool's namespace, but the library exports them, so you can write true and false on their own. {s3} As with structures, constructors just hold data and run no code. The difference is that an inductive type can have more than one."
 },
 {
  "id": "F18",
  "ch": 3,
  "ti": "Nat: zero, or one more",
  "vo": "The natural numbers are an inductive type too. A Nat is either zero, or the successor of another Nat. {s1} Successor means one greater than. Think of zero as an end cap, and each successor as a bead threaded on, wrapping a smaller number. {s2} So four is Nat-dot-succ of Nat-dot-succ of Nat-dot-succ of Nat-dot-succ of Nat-dot-zero: four beads on a zero cap. {s3} The only real difference from Bool is that succ takes an argument, and that argument is a Nat, the very type being defined. That's what makes Nat recursive, and why it can be as large as you like."
 },
 {
  "id": "F19",
  "ch": 3,
  "ti": "Compared with classes",
  "vo": "If you've used an object-oriented language, here's the comparison. In C sharp or Java, you might write Nat as an abstract class with two subclasses, Zero and Succ. That makes three types, and Succ's constructor is code that runs. {s1} The Lean definition makes only one type, Nat, with two constructors. They're more like subclasses than like constructors, but they aren't types of their own. {s2} In TypeScript you'd write a union of objects, each with a tag saying which kind it is. Lean's constructors are like those tags, again without the extra types."
 },
 {
  "id": "F20",
  "ch": 4,
  "ti": "Pattern matching",
  "vo": "So how do you use a value of an inductive type? In many languages, you first check which subclass you've got, with something like instance-of, and then read the fields that subclass has. {s1} In Lean, one construct does both: match. Here's is-Zero. It matches its argument n against each constructor in turn. {s2} Think of each arm as a stencil. If n was built with Nat-dot-zero, the first stencil fits and the answer is true. If it was built with Nat-dot-succ, the second fits and the answer is false. {s3} Choosing the branch and naming the data inside happen together."
 },
 {
  "id": "F21",
  "ch": 4,
  "ti": "isZero, step by step",
  "vo": "Here it is step by step. is-Zero of zero becomes a match on Nat-dot-zero. The first stencil fits, so the result is true. {s1} Now is-Zero of five. Five is really Nat-dot-succ applied five times to zero. {s2} That value doesn't fit the zero stencil, but it does fit succ-k, so the result is false. Lean only had to look at the outermost bead."
 },
 {
  "id": "F22",
  "ch": 4,
  "ti": "pred: the name inside",
  "vo": "The name in a pattern isn't decoration. Take pred, the predecessor, one less than a number. Pred of five is four, pred of eight hundred thirty-nine is eight hundred thirty-eight, and since Nat has no negative numbers, pred of zero is just zero. {s1} The code checks which constructor built n. If it was zero, the answer is zero. If it was succ, the name k now stands for the number inside, and that's exactly the predecessor. {s2} So pred of five becomes pred of succ four. The pattern succ-k fits, k is four, and the answer is four: peel one bead, and keep the rest."
 },
 {
  "id": "F23",
  "ch": 4,
  "ti": "Matching a structure",
  "vo": "Pattern matching works on structures too. To get the depth of a three-D point, match it against a pattern with a name for each field: h, w and d. {s1} The point fits, each name captures its field, and the function returns d, three point zero here. {s2} Here, p-dot-z would be simpler. But when you need several fields at once, a structure pattern can be the clearest way to write it."
 },
 {
  "id": "F24",
  "ch": 5,
  "ti": "Recursion follows the data",
  "vo": "Because Nat is recursive, you can't write one match arm per number. Functions on it are recursive too, and they follow a recipe. First, decide what to do at zero. Then, decide how to turn the answer for k into the answer for one more than k. {s1} Here's even. Zero is even, so that's true. And a successor is even exactly when the number before it isn't, so the answer is not, even of k. {s2} Start at the zero cap with true, and each bead flips it: false, true, false. Three is not even. This shape is called structural recursion."
 },
 {
  "id": "F25",
  "ch": 5,
  "ti": "Every recursion must stop",
  "vo": "Unlike most languages, Lean checks that every recursive function eventually reaches its base case. For programs, that rules out accidental infinite loops. For proofs, it matters even more. {s1} So here's a broken version of even. In the successor case, it calls itself on n again, instead of on k. Nothing ever gets smaller, so it would go round forever. {s2} Lean won't accept it. The message says it couldn't show termination, because the argument is unchanged in the recursive call."
 },
 {
  "id": "F26",
  "ch": 5,
  "ti": "Adding by recursion",
  "vo": "Addition can be written the same way. It takes two numbers, but only needs to look at the second. Adding zero to n gives n. Adding the successor of k-prime gives the successor of n plus k-prime. The prime is a hint that k-prime is related to k, but not the same. {s1} Here's plus three two. Two is succ of succ of zero. Each step matches one bead and moves it outside the recursive call, until the call reaches zero and gives back three. {s2} In beads: the two beads come off one at a time and are threaded back onto three. That's five."
 },
 {
  "id": "F27",
  "ch": 5,
  "ti": "Multiplying and subtracting",
  "vo": "Once you see addition as applying successor k times, the rest follow. Multiplication adds n to itself k times, and subtraction takes the predecessor k times. Both have the same shape: an answer at zero, then a step from k-prime to its successor. {s1} Three times four is twelve. Seven minus two is five. And two minus seven is zero, because pred stops at zero."
 },
 {
  "id": "F28",
  "ch": 5,
  "ti": "Not every recursion is structural",
  "vo": "Not every function fits the recipe. Division can be written as repeated subtraction: if n is less than k, the answer is zero; otherwise it's one more than n minus k, divided by k. {s1} Lean rejects it. The recursive call isn't on a bead peeled off the input. It's on n minus k, the result of another function, so Lean can't see that it's getting smaller. {s2} And it's right to worry. Divide five by zero, and five minus zero is five again, so the function would call itself forever. {s3} When a function like this really does terminate, you can give Lean the reason, and then it's accepted."
 },
 {
  "id": "F29",
  "ch": 6,
  "ti": "Build it, take it apart",
  "vo": "So, in short. {s1} You build values from constructors: structures bundle named fields, and inductive types offer a choice of constructors, some of which can contain smaller values of the same type. {s2} You take values apart with match, one arm per constructor, using the same shapes you built them with. {s3} And recursive functions follow the shape of the data: an answer at zero, a step to the next one, and a guarantee from Lean that they stop. Knowing how to build a value means knowing how to take it apart."
 },
 {
  "id": "F30",
  "ch": 6,
  "ti": "Title card",
  "vo": "Build it. {s1} Take it apart."
 }
];
