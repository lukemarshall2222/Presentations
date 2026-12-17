// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Everything Evaluates";
export const SLUG = "everything-evaluates";
export const CHAPTERS = ["Cold open","What Lean is, and how you talk to it","Evaluation: programs are expressions","Types","Definitions and functions","Types are values too","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "One line, one value",
  "vo": "Here's a single line of Lean. Hash-eval, one plus two. {s1} And right beside it, Lean answers: three. {s2} That's the whole idea of Lean as a programming language. You write an expression, and Lean tells you its value. No list of instructions to run in order, and no variables changing behind your back. Just expressions, and their values. Everything evaluates."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title and road map",
  "vo": "This video builds up from that one line. {s1} First, evaluation: how Lean finds the value of an expression, step by step, the way you'd work out arithmetic. {s2} Then types, which every expression has before it can be evaluated. {s3} Then definitions and functions, including the surprising fact that every Lean function takes exactly one argument. {s4} And finally, a twist: in Lean, types are values too."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Two doors into one language",
  "vo": "Lean began life as a theorem prover: a tool for writing mathematical proofs, and having a computer check every step. It was first developed at Microsoft Research, and is now developed at the Lean F-R-O. {s1} It's built on a logic called dependent type theory, and in that logic, programs and proofs are made of the same stuff. So Lean is also a programming language, and a serious one: Lean is largely written in Lean itself. {s2} There are two doors into Lean, then. This video goes through the programs door."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Four words for Lean",
  "vo": "As a programming language, Lean is described with four words. {s1} Strict: when you call a function, its arguments are worked out first, before the body runs, just as in most languages. {s2} Pure: a program can't quietly change memory, or send an email, or delete a file. {s3} Functional: functions are values like any other, and running a program works like evaluating a mathematical expression. {s4} And dependent types, the most unusual of the four: types can contain programs, and programs can compute types."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Pure: unless the type says so",
  "vo": "Pure deserves a closer look, because it shapes everything else. In most languages, any function call might write to a file, send a message over the network, or update a database. Those are called side effects. {s1} In Lean, evaluating an expression can't do any of that on the quiet. {s2} A Lean program can still do those things, but only when its type says so. A function whose type says nothing about effects just computes a value, and you can trust it to do only that."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Four tools",
  "vo": "To work in Lean, you'll meet four tools. {s1} Ee-lan installs Lean and switches between its versions, the way rust-up does for Rust. And Lake builds projects and fetches their dependencies, like cargo or make. {s2} Lean itself checks and compiles files, though you'll rarely run it by hand. And an editor plugin, for V-S Code or Emacs, shows you what Lean has to say as you type."
 },
 {
  "id": "F07",
  "ch": 1,
  "ti": "The editor is the REPL",
  "vo": "Many languages give you a repple: a prompt where you type an expression, and the answer prints underneath. {s1} Lean puts that loop inside your editor instead. You write hash-eval in front of any expression in your file, and the answer appears beside your code, in a panel called the infoview. Change the code, and the answer updates as you type. {s2} One practical tip. Lean code uses symbols like the Greek letter alpha, and arrows. To type one, write a backslash followed by its name: backslash alpha becomes alpha."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Evaluation is arithmetic",
  "vo": "So what does evaluating mean? It's what you already do with arithmetic. Take two times, three plus one. {s1} First, three plus one is replaced by its value, four. {s2} Then two times four becomes eight. Eight can't be simplified any further. It's a value, and you're done. {s3} If an expression contains a variable, like x plus one, you can't finish until you know what x is. In Lean, programs are expressions, and running a program means evaluating it, exactly like this."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Names are labels, not boxes",
  "vo": "In most languages, a program is a list of instructions carried out in order, and a variable is a box in memory. {s1} You put one in the box, then later overwrite it with two, and along the way the program might save a file or send a request. Those extra actions are the side effects. {s2} Lean works the way mathematics does. Once a name has a value, it's never reassigned, and evaluating an expression has no side effects at all. {s3} So a Lean name isn't a box you can refill. It's a label stuck on a value."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Swap equals for equals",
  "vo": "This gives you a powerful guarantee. Look at ten minus, two plus two. It's six. {s1} Two plus two, three plus one, and plain four all have the same value. {s2} So you can swap any one of them in for another, and the whole expression still comes out as six. {s3} In Lean that's always true, however big the program. Replacing an expression with another one of the same value never changes the result, because nothing else is going on behind the scenes. You can understand each piece on its own."
 },
 {
  "id": "F11",
  "ch": 2,
  "ti": "#eval, and the order of operations",
  "vo": "To ask Lean for a value, write hash-eval in front of an expression. Hash-eval, one plus two times five. {s1} Lean replies: eleven. {s2} The usual order of operations applies. Multiplication comes first, so two times five is ten, and one plus ten is eleven. {s3} Not fifteen. If you want the addition first, you add parentheses, just as you would on paper."
 },
 {
  "id": "F12",
  "ch": 2,
  "ti": "A space means \"apply\"",
  "vo": "Calling a function is the most common thing a program does, so Lean keeps it short. Most languages write the function, then its arguments in brackets, separated by commas. {s1} Lean just writes the function, then a space, then the argument. {s2} So to join two strings, you don't write String-dot-append, open bracket, the two strings, close bracket. You write String-dot-append, then the first string, then the second, separated by spaces. {s3} And Lean answers: Hello, Lean!"
 },
 {
  "id": "F13",
  "ch": 2,
  "ti": "Calls inside calls",
  "vo": "Brackets come back when an argument is itself a function call. {s1} Leave them out, and Lean reads the second String-dot-append as just another argument to the first one: four arguments, where it expects two. {s2} With brackets, the inner call is a single argument. Lean finds its value first, oak tree, {s3} and then appends that to great, giving great oak tree. It's the same rule as in arithmetic, where the brackets in one plus two, times five, go first."
 },
 {
  "id": "F14",
  "ch": 2,
  "ti": "\"if\" is an expression",
  "vo": "Many languages have two kinds of conditional. An if statement, which decides which instructions to run, and a conditional expression, like the question-mark-colon operator in C. {s1} Lean has only the expression: if, then, else. Its whole job is to produce a value. Here's one, inside a string append. {s2} First the condition: one is greater than two, which is false. {s3} With a false condition, the whole if becomes its else branch: the string no. {s4} And appending gives: it is no."
 },
 {
  "id": "F15",
  "ch": 2,
  "ti": "Lean says no: a missing argument",
  "vo": "Now leave out the last argument. Hash-eval, String-dot-append, it is. {s1} Lean says no, with a long message about not being able to display a value of type String arrow String. {s2} Here's what it means. A function given only some of its arguments doesn't fail. It becomes a new function, still waiting for the rest. And a function isn't something Lean can print. You'll meet these half-fed functions again in a few minutes."
 },
 {
  "id": "F16",
  "ch": 2,
  "ti": "Your turn: two ways to nest",
  "vo": "Time to try one yourself. Here are two expressions that nest String-dot-append in different ways. {s1} What does each one evaluate to? <gap 4> {s2} Both give the same value: the string A B C. The grouping changed, but the value didn't. {s3} And one more, quickly. If three equals four, then equal, else not equal. Three isn't four, so the answer is the else branch: not equal."
 },
 {
  "id": "F17",
  "ch": 3,
  "ti": "Four jobs of a type",
  "vo": "Every Lean expression has a type, and types do four jobs. {s1} They tell the compiler how to store a value in memory. {s2} They tell other programmers what you meant. A type is a small specification, and the compiler makes sure the code meets it. {s3} They rule out whole classes of mistakes, like adding a number to a string, so you need fewer tests. {s4} And they let Lean write some routine code for you. Lean's types can say far more than most: even, this sort returns a reordering of its input. But the simple types come first."
 },
 {
  "id": "F18",
  "ch": 3,
  "ti": "Every value wears a type tag",
  "vo": "Every expression needs a type before Lean will evaluate it. Usually Lean works the type out on its own, but you can always state it, with a colon inside brackets. One plus two, colon, Nat. {s1} The answer is still three. {s2} Picture every value wearing a small tag that says its type. Nat is the natural numbers: zero, one, two, and upward, with no largest one. It's the type Lean picks by default for a number like three."
 },
 {
  "id": "F19",
  "ch": 3,
  "ti": "Subtraction that stops at zero",
  "vo": "Because Nat has no negative numbers, subtraction stops at zero. One minus two, as a Nat, {s1} is zero, not minus one. {s2} If you want negative numbers, ask for Int, the integers. One minus two, as an Int, is minus one. {s3} Compare C, where unsigned numbers wrap around: one minus two lands on the largest number the type can hold. Nat has no largest number to wrap round to, so it stops at zero instead."
 },
 {
  "id": "F20",
  "ch": 3,
  "ti": "#check reads the tag",
  "vo": "Sometimes you want the type without the value. For that there's hash-check. Hash-check, one minus two, as an Int. {s1} Lean replies with the expression and its type: one minus two, colon, Int. It never does the subtraction. {s2} Think of it this way. Hash-check reads the tag, and hash-eval opens the box."
 },
 {
  "id": "F21",
  "ch": 3,
  "ti": "Lean says no: a type mismatch",
  "vo": "When an expression can't be given a type, both commands refuse. Here, String-dot-append is handed a list of two strings, where it expects a single string. {s1} Lean says: application type mismatch. The argument has type List String, but is expected to have type String. {s2} The argument simply doesn't fit the slot. And you find out before the program ever runs."
 },
 {
  "id": "F22",
  "ch": 4,
  "ti": "def, and colon-equals",
  "vo": "To give something a name, use def. Def hello, colon-equals, the string Hello. {s1} Notice the colon-equals. Lean uses it for defining, and saves the plain equals sign for saying that two things are equal. Most definitions also state their type: def lean, colon String, colon-equals Lean. {s2} Now both names can be used, in any expression that comes after their definitions. String-dot-append, hello, then a space and lean, gives Hello Lean."
 },
 {
  "id": "F23",
  "ch": 4,
  "ti": "Functions use def too",
  "vo": "Functions use the same def. The arguments go after the name, each with its type, and the result type comes after them. Add one takes a Nat called n, and returns n plus one. {s1} Hash-eval, add one, seven, gives eight. {s2} More arguments just means more brackets, separated by spaces. Maximum takes two Nats, n and k, and returns k if n is less than k, and otherwise n. {s3} And space-between takes two strings, and joins them with a space in the middle."
 },
 {
  "id": "F24",
  "ch": 4,
  "ti": "A call is substitution",
  "vo": "Calling a function is evaluation too. Take maximum, of five plus eight, and two times seven. {s1} First the arguments are evaluated, because Lean is strict: thirteen and fourteen. {s2} Then the argument names in the body are replaced by those values. n becomes thirteen, and k becomes fourteen, giving: if thirteen is less than fourteen, then fourteen, else thirteen. {s3} The condition is true, so the answer is fourteen. Substitute, then evaluate. That's all a function call is."
 },
 {
  "id": "F25",
  "ch": 4,
  "ti": "Function types",
  "vo": "Functions have types too. A function that takes a Nat and returns a Nat has type Nat arrow Nat. {s1} Picture add one as a machine: a Nat goes in, and a Nat comes out. {s2} If you hash-check add one by name, Lean shows its signature, including the argument's name. {s3} Put the name in brackets, and Lean shows the type itself: Nat arrow Nat. And maximum, with two arguments, has type Nat arrow Nat arrow Nat. {s4} If the arrow is awkward to type, a hyphen followed by a greater-than sign means the same thing."
 },
 {
  "id": "F26",
  "ch": 4,
  "ti": "One argument at a time",
  "vo": "Here's the surprise. Behind the scenes, every Lean function takes exactly one argument. Maximum looks as if it takes two. But give it just one, three, {s1} and what comes out is another function: maximum three, which is waiting for the second number. {s2} Give that one ten, and out comes ten. {s3} Lean agrees. Hash-check maximum three says its type is Nat arrow Nat. And space-between, given hello, is a function from String to String. {s4} So Nat arrow Nat arrow Nat really means Nat arrow, in brackets, Nat arrow Nat: the arrows group to the right. This trick is called currying, after the logician Haskell Curry."
 },
 {
  "id": "F27",
  "ch": 4,
  "ti": "Your turn: one argument in",
  "vo": "Your turn. Suppose join-strings-with puts its first string between the other two. So join-strings-with, a comma, one, and another, gives: one, comma, and another. Its type is String arrow String arrow String arrow String. {s1} What's the type of join-strings-with, given just a colon and a space? <gap 4> {s2} String arrow String arrow String. One argument has been used up, so the result is a function still waiting for two more strings."
 },
 {
  "id": "F28",
  "ch": 5,
  "ti": "Defining a type",
  "vo": "In Lean, types aren't a separate language bolted on. They're expressions like any other, so you can define them with def. Def Str, colon Type, colon-equals String. {s1} Now Str can be used as a type. Def a-Str, colon Str: this is a string. {s2} It works because of the same rule as everything else: a defined name can be replaced by its definition. Peel back the Str label, and String is underneath."
 },
 {
  "id": "F29",
  "ch": 5,
  "ti": "Lean says no: a numeral with nowhere to go",
  "vo": "So try the same with numbers. Def Natural-Number, colon Type, colon-equals Nat. Then def thirty-eight, colon Natural-Number, colon-equals thirty-eight. {s1} Lean says no. It failed to find a way to read the numeral thirty-eight as a Natural-Number. {s2} Here's why. In Lean, a number literal can stand for a value of many types, so that new types can use numerals too. To read one, Lean looks up the expected type in a table. It finds entries for Nat, Int and Float. But it doesn't look underneath the Natural-Number label, so it finds nothing."
 },
 {
  "id": "F30",
  "ch": 5,
  "ti": "Two fixes, and glass labels",
  "vo": "There are two easy fixes. {s1} You can tell Lean the numeral is a Nat: thirty-eight, colon Nat. That type-checks, because Natural-Number is Nat, by definition. {s2} Or define the name with abbrev, instead of def. Abbrev N, colon Type, colon-equals Nat. Now thirty-nine works as an N. An abbrev is like a label made of glass: Lean always sees straight through it. {s3} Definitions that Lean unfolds like this are called reducible. Lean doesn't unfold everything, because types would balloon into huge expressions, slow to check and hard to read."
 },
 {
  "id": "F31",
  "ch": 6,
  "ti": "In short",
  "vo": "So, in short. {s1} A Lean program is an expression, and running it means evaluating it: replacing pieces by their values until only a value is left. {s2} Every expression has a type, a tag that hash-check can read, checked before anything runs. {s3} Functions are values too, and each one takes a single argument at a time. {s4} And types are values as well. You can name them, and Lean can see through the names."
 },
 {
  "id": "F32",
  "ch": 6,
  "ti": "Title card",
  "vo": "Write an expression. {s1} Lean tells you its value."
 }
];
