// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Saying It Shorter";
export const SLUG = "saying-it-shorter";
export const CHAPTERS = ["Cold open and refresher","Characters, strings and slices","Less to write","Naming and matching","Functions without names, and namespaces","Wrap-up"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "The same thing, in fewer words",
  "vo": "Here's a function that counts the entries in a list. {s1} And here it is again, saying exactly the same thing, in fewer words. {s2} Or take a function that adds one to a number. You can write it with a keyword and a parameter name, or with nothing but a centred dot in parentheses. {s3} This video is about that kind of shorthand: what Lean lets you leave out, and when it's worth leaving out. And it starts with text, because strings have a trick of their own."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "A quick refresher: expressions and functions",
  "vo": "First, a quick refresher on the basics. In Lean, a program is an expression, and running it means evaluating it. Hash-eval one plus two, and Lean answers three. {s1} You give things names with def. Here's add-one. It takes a Nat, a natural number, and returns that number plus one. So its type is Nat arrow Nat. {s2} Think of it as a machine with one slot. Put in seven, and out comes eight."
 },
 {
  "id": "F03",
  "ch": 0,
  "ti": "A quick refresher: data",
  "vo": "Data is built from constructors. A point is a box made by Point-dot-mk, holding an x and a y. You take values apart with match, which checks which constructor built a value and names what's inside. {s1} A list is a chain of cons cells, ending in nil. Square brackets write the whole chain at once, and a double colon adds one entry to the front. {s2} An argument in curly braces, like alpha here, is implicit: Lean works it out from the other arguments, so you never pass it yourself. {s3} And two small types do a lot of work. An Option holds either some value, or none. A pair holds two values at once."
 },
 {
  "id": "F04",
  "ch": 0,
  "ti": "Saying It Shorter",
  "vo": "So here's the plan. {s1} First, strings, and a clever way to cut them without copying. {s2} Then, the parts of a definition you can leave out, and the parts you shouldn't. {s3} Then, naming things along the way, and matching on more than one thing at once. {s4} And finally, functions with no name at all, and names that live in namespaces."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Characters and strings",
  "vo": "In Lean, text is Unicode. A single character is a Char, written in single quotes. A string is a sequence of characters, written in double quotes. {s1} Two plus signs join two strings: Hello, plus world, gives Hello, world. {s2} And String-dot-push adds one character to the end. Like any function in the String namespace, you can call it with a dot, straight from the string itself: Hello, dot push, exclamation mark."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Stored as bytes",
  "vo": "Under the hood, a string is stored as bytes, in the encoding called U-T-F-eight. {s1} Most letters take one byte each. A Greek alpha takes two. So the bytes don't line up neatly with the characters. {s2} And because Lean never changes a value in place, removing even one character from the front would mean copying all the rest into a new string. {s3} So many string operations do something cheaper. They return a slice: a window onto the original string, with a start and an end. The bytes never move."
 },
 {
  "id": "F07",
  "ch": 1,
  "ti": "A window, not a copy",
  "vo": "Here's a slice at work, on the words small tortoiseshell. {s1} Drop six characters from the front. Lean doesn't build a new string. It slides the left edge of a window six places to the right, and the result is a String-dot-Slice. {s2} Now drop five from the end. The right edge slides in. The window shows tortoise, and still, not one character has been copied. {s3} Only at the very end does copy lift what's in the window out, as a real string of its own. One copy, at the end, instead of one at every step."
 },
 {
  "id": "F08",
  "ch": 1,
  "ti": "Three ways to say what to drop",
  "vo": "Functions like drop-While and drop-End-While keep removing characters for as long as a pattern matches. The pattern can be one of three things. {s1} A character. Drop the letter l from the end of red admiral, and you get red admira. Notice there are no quotation marks: Lean shows slices without them. {s2} A string. Drop the word the, and a space, from the front of the the butterfly, and both copies go, leaving butterfly. {s3} Only complete matches are removed. In gray grayling, the first gray and its space go. The second gray is followed by an l, not a space, so it stays. {s4} Or a test: a function that answers true or false. Char-dot-is-Alpha is true for letters, so dropping from the end stops at the space, and red, with its space, is left."
 },
 {
  "id": "F09",
  "ch": 1,
  "ti": "Two messages about patterns",
  "vo": "Two error messages are worth learning to read here. {s1} Leave the pattern out, and Lean says it doesn't know how to synthesize an implicit argument called rho. In plain words: you didn't say what to drop, so Lean can't tell which kind of pattern you meant. {s2} Pass something that isn't a pattern, like a list holding the number twelve, and Lean says it failed to synthesize a backward pattern for it. It has no way to search text for a list of numbers. {s3} The fix is the same both times: give it a character, a string, or a test."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Leave the type argument out",
  "vo": "Start with the parts of a definition you can leave out. Here's length, with its type argument, alpha, in curly braces, so it's implicit. {s1} You don't even have to declare alpha. Just use it. {s2} When Lean meets a name it doesn't know in a type, like this alpha, it adds it as an implicit argument for you, automatically. For definitions with lots of type arguments, that saves a great deal of writing."
 },
 {
  "id": "F11",
  "ch": 2,
  "ti": "Match arms, straight after the type",
  "vo": "Notice that xs, the list, is used only once: it's handed straight to match. {s1} When that happens, you can skip naming it. {s2} Move its type to the right of the colon, so length's type reads List alpha arrow Nat. Then write the match arms directly, in place of the colon-equals. {s3} Three versions, one function. The last one says only what matters: what to do with an empty list, and what to do with an entry followed by the rest."
 },
 {
  "id": "F12",
  "ch": 2,
  "ti": "More than one argument",
  "vo": "The same style works with several arguments: separate the patterns with commas. drop takes a number and a list, and removes that many entries from the front. Zero and any list: give back the list. Anything and an empty list: empty. A successor and a non-empty list: drop one fewer from the rest. {s1} Drop two from one, two, three, four, and you get three, four. {s2} You can also mix the two styles: name some arguments before the colon, and match on the rest. from-Option takes a default, then an Option. {s3} It's in the standard library as Option-dot-get-D. Some salmonberry gives salmonberry. None gives the default, the empty string."
 },
 {
  "id": "F13",
  "ch": 2,
  "ti": "What Lean can work out",
  "vo": "Lean can often work types out for itself, so you can leave them off, on def and on let alike. As a rule of thumb: {s1} literal values usually work. Fourteen, on its own, is a Nat. {s2} Return types often work. Give id's argument a type, and Lean works out that it returns the same type. {s3} But parameters usually need their types. Leave x's type off, and Lean fails to infer it. {s4} And even when Lean does find a type, it may not be the one you meant. Fourteen could just as well have been an Int. Lean picked Nat, because nothing said otherwise."
 },
 {
  "id": "F14",
  "ch": 2,
  "ti": "Err on the side of annotations",
  "vo": "So how much should you leave out? Generally, err on the side of too many type annotations, not too few. {s1} They tell a reader what you meant, without making them ask Lean. {s2} They make errors show up where the mistake really is. {s3} They help you write the program: the type is a specification, and Lean checks you against it as you go. {s4} And inference is only best effort. Lean's types are so expressive that there's often no single best type to find. {s5} Leave every type off unzip, for example, and Lean complains that a pattern contains metavariables: unknown parts it couldn't fill in. When a message says failed to infer, or mentions a metavariable, that's your cue to add a type."
 },
 {
  "id": "F15",
  "ch": 3,
  "ti": "Two calls where one will do",
  "vo": "Now, naming things. Here's unzip: it turns a list of pairs into a pair of lists. For a pair x, y at the front, put x on the front of the first list, and y on the front of the second. {s1} But look closely: it unzips the rest of the list twice, once for each half. {s2} And each of those calls does the same again, all the way down. With three pairs, that's fifteen calls. {s3} Every extra pair doubles the count. Ten pairs would mean over two thousand calls, for a job that needs eleven."
 },
 {
  "id": "F16",
  "ch": 3,
  "ti": "Name it once, with let",
  "vo": "The fix is to name the result. let gives a name to a value inside a definition. Here, unzipped is the result of unzipping the rest of the list, {s1} computed once, and then used twice. {s2} Now three pairs take four calls, not fifteen. Naming a value is also saving it. {s3} One layout rule: the expression that uses the name goes on the next line, starting no further right than the word let. Or, to keep it all on one line, separate the two with a semicolon."
 },
 {
  "id": "F17",
  "ch": 3,
  "ti": "let with a pattern",
  "vo": "let can also take a value apart. The result here is a pair, {s1} so instead of one name and two accessor calls, you can match it straight away against a pair pattern, xs and ys. {s2} Unzip one-a, two-b, three-c, and you get the numbers in one list and the letters in the other. {s3} This only works when one pattern covers every possible value. A pair has just one constructor, so a single pattern is enough. A list could be empty or not, so a single pattern won't do."
 },
 {
  "id": "F18",
  "ch": 3,
  "ti": "let rec: a helper that calls itself",
  "vo": "One difference from def: a local definition that calls itself has to say so, with let rec. Here's reverse. It uses a helper that walks down the list, moving one entry at a time onto a second list, called so-far. {s1} Start with one, two, three, and nothing so far. One moves over. Then two lands on top of it. {s2} Then three. When the input runs out, so-far holds the list reversed: three, two, one. {s3} Without the word rec, helper wouldn't be allowed to refer to itself."
 },
 {
  "id": "F19",
  "ch": 3,
  "ti": "Match two things at once",
  "vo": "match can inspect several values at once, too: list them with commas, and write the patterns the same way. Here's drop again, written that way. {s1} It looks like matching on a pair, but there's a real difference. Here's a function that checks whether two lists have the same length, written by matching on the pair of xs and ys. Lean rejects it: it can't show that the function finishes. Wrapped in a pair, the link between xs and the shorter list, xs-prime, is hidden from it. {s2} Match on xs comma ys instead, and Lean keeps track of each value and its own pattern. It can see both lists shrinking, and it accepts the definition."
 },
 {
  "id": "F20",
  "ch": 3,
  "ti": "Numbers in patterns",
  "vo": "Numbers can be matched with ordinary numerals and plus, just as lists can be matched with square brackets. Here's even, written with zero and successor. {s1} And here it is with zero, and n plus one. {s2} Behind the scenes, n plus one means one successor wrapped around n. n plus two means two of them. Lean turns this notation back into successors. {s3} So halve, which divides by two and drops the remainder, reads naturally: zero and one both give zero, and n plus two gives half of n, plus one."
 },
 {
  "id": "F21",
  "ch": 3,
  "ti": "Your turn: halve 5",
  "vo": "Here's halve again. {s1} Your turn: what is halve of five? <gap 4> {s2} Five is three plus two, so halve five is halve three, plus one. Three is one plus two, so that's halve one plus one, plus one. Halve one is zero, so the answer is two. And remember, halve n plus one means halve of n, then plus one: a function call binds more tightly than plus."
 },
 {
  "id": "F22",
  "ch": 3,
  "ti": "Keep the number on the right",
  "vo": "One catch. Addition is commutative, so you might write two plus n instead. {s1} Lean rejects it. The message says n only occurs in positions that are inaccessible to pattern matching. {s2} The plus in a pattern isn't really addition. It's a way of writing successors, and the number of them has to be the literal on the right. With n plus two, Lean peels off two successors and finds n. With two plus n, there's nothing it can peel."
 },
 {
  "id": "F23",
  "ch": 3,
  "ti": "if let: when one constructor matters",
  "vo": "Last in this group: if let. Here's a type for a few pieces of formatted text: a line break, a plain string, emphasis, or strong emphasis. {s1} Suppose you only care whether it's a plain string. With match, you write the case you want, and an underscore to catch all the rest. {s2} if let says the same thing more directly: if this value is an Inline-dot-string, call its contents s, and return some s. Otherwise, none. It's like a let with a pattern, but because there's an else, the pattern doesn't have to cover every case. {s3} A string gives some of its text. A line break gives none."
 },
 {
  "id": "F24",
  "ch": 4,
  "ti": "Functions without names",
  "vo": "Functions don't need names. {s1} Write fun, a parameter, a double arrow, and the body, and you have a function as an expression: fun x, to x plus one. Lean says its type is Nat arrow Nat. {s2} Parameter types go in parentheses, just as with def, and implicit ones in curly braces. {s3} These are called lambda expressions, after the Greek letter lambda that mathematicians use for them. Lean accepts the lambda too, but fun is what you'll usually see."
 },
 {
  "id": "F25",
  "ch": 4,
  "ti": "Patterns in fun, and def as fun",
  "vo": "fun can take match arms directly, the same way def can. This one returns the predecessor of a number, if there is one. {s1} Ask Lean for its type, and it echoes the function back with a named argument and a match expression. Much of Lean's shorthand expands into simpler forms like this, and sometimes the expansion shows through. {s2} It also means any def can be written as a name for a fun. Here, double is defined as a fun with two arms. Double twenty-one is forty-two."
 },
 {
  "id": "F26",
  "ch": 4,
  "ti": "The centred dot",
  "vo": "For tiny functions, even fun is a lot of ceremony. In fun x, to x plus one, six characters introduce the function, and the body is just three. {s1} So Lean has a shorthand. A centred dot inside parentheses stands for the parameter, and the parentheses mark the body. Open paren, dot, plus one, close paren: the same function. {s2} Both kinds apply like any other function. fun x, to x plus x, applied to five, is ten. And dot times two, applied to five, is ten as well."
 },
 {
  "id": "F27",
  "ch": 4,
  "ti": "Which parentheses, which dot?",
  "vo": "The dot makes a function out of the nearest parentheses around it. {s1} So in open paren, dot plus five, comma three, close paren, the whole thing is the function: it takes a number, and returns a pair. {s2} Put one more pair of parentheses around dot plus five, and now it's a pair: a function, and the number three. {s3} With several dots, they become parameters from left to right. Two dots, applied to one and two: the first dot takes one, the second takes two, giving the pair one, two."
 },
 {
  "id": "F28",
  "ch": 4,
  "ti": "Namespaces",
  "vo": "Every name in Lean lives in a namespace, written with a dot. List-dot-map and Array-dot-map are different names, so they never clash. {s1} You can define a name straight into a namespace. Nat-dot-double lives in Nat, and because Nat is also a type, you can call it with a dot from any Nat: four, dot double, is eight. {s2} Or put a run of definitions between namespace and end. Here, triple and quadruple both land in New-Namespace, and their full names carry its prefix. {s3} To use them without the prefix, open the namespace. Open, then in, does it for a single expression or command. Open on its own does it for the rest of the file."
 },
 {
  "id": "F29",
  "ch": 4,
  "ti": "Angle brackets",
  "vo": "Structures can be built without field names, too. Write the values in angle brackets, in order, and Lean passes them to the constructor. Careful: these aren't the less-than and greater-than signs. They're different characters, typed with a backslash before less-than and greater-than. {s1} Like the curly-brace notation, this needs Lean to know which structure you mean. On its own, angle brackets one, two fails: the expected type couldn't be determined. {s2} Say it's a Point, and you get the point with x one and y two."
 },
 {
  "id": "F30",
  "ch": 4,
  "ti": "String interpolation",
  "vo": "Last shorthand: string interpolation. Put s-bang in front of a string, and any expression in curly braces inside it is replaced by its value, much like f-strings in Python. {s1} Three fives is fifteen. {s2} But not every value can go in. Put the function triple itself in the hole, without its argument, and Lean fails to synthesize a To-String instance for Nat arrow Nat. {s3} Lean keeps a lookup table of how to turn each type into text. Numbers, strings and floats are in it. Functions aren't: there's no standard way to write a function down as text. It's the same reason hash-eval can't show you a function."
 },
 {
  "id": "F31",
  "ch": 5,
  "ti": "Everything, in six pictures",
  "vo": "So, to sum up. {s1} In Lean, computing is evaluating: you replace pieces of an expression with their values, step by step, until only a value is left. Names never change; they're labels for values. {s2} Every function takes exactly one argument. Several arguments means a function that returns a function. {s3} Every expression has a type. Write most of them down: they say what you meant, and Lean checks them. {s4} New types are built from constructors, which only hold data, and pattern matching takes them apart again. {s5} Strings are stored as U-T-F-eight, and slices let you cut them without copying. {s6} And every recursive function must finish, which Lean checks by making sure each call works on something smaller."
 },
 {
  "id": "F32",
  "ch": 5,
  "ti": "Build it, take it apart",
  "vo": "Notice the thread that runs through all of it. The way you write a value, some two, {s1} is the same way you write the pattern that takes it apart: some x. Knowing how to build a value means knowing how to take it apart. {s2} And everything in this video, from slices to the centred dot, is shorthand for those same few ideas. Less to write, and the same meaning underneath."
 },
 {
  "id": "F33",
  "ch": 5,
  "ti": "Title card",
  "vo": "Write an expression, and Lean evaluates it. {s1} Everything evaluates."
 }
];
