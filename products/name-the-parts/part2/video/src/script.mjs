// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Print It, Then Teach It";
export const SLUG = "print-it-then-teach-it";
export const CHAPTERS = ["Cold open","From loose numbers to a struct","Printing it","Methods","Associated functions","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Two numbers that belong together",
  "vo": "Here's a small program that works out the area of a rectangle, thirty pixels wide and fifty high. {s1} Run it, and it prints fifteen hundred square pixels. Correct. {s2} But look at what it's made of: two separate numbers. They belong together, they describe one rectangle, and nothing in the code says so."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: Print It, Then Teach It",
  "vo": "Print It, Then Teach It. {s1} We'll gather the two numbers into a struct, get that struct to print itself, teach it to answer questions with methods, and finish with functions that belong to the type rather than to any one value."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Loose variables",
  "vo": "Start with the signature. The function is called area, and it takes a width and a height. {s1} Two separate parameters. That they're the two sides of the same rectangle is something you can only guess from their names. {s2} And nothing enforces it. Pass the width of one rectangle and the height of another, and it compiles just the same."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "A tuple",
  "vo": "One fix is a tuple: put both numbers in one value, rect one, thirty and fifty. {s1} Now area takes a single argument, and the two numbers travel together. That's better. {s2} But inside, the parts have lost their names. Dimensions dot zero times dimensions dot one. Which one is the width? You have to remember that the width comes first. {s3} For the area it makes no difference. But if this code drew the rectangle on screen, mixing them up would matter."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "A struct",
  "vo": "Better still: a struct. Call it Rectangle, with two fields, width and height, both u-thirty-two. {s1} Now the whole has a name, and so does each side. {s2} The area function takes a reference to a Rectangle, and main passes ampersand rect one. That's a borrow, not a move, so main still owns rect one afterwards and can keep using it. {s3} Inside, the body reads rectangle dot width times rectangle dot height. Reading fields through a borrow doesn't move them. The program prints the same fifteen hundred, and now the code says what it means."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Printing with {} fails",
  "vo": "While debugging, it would help to print a rectangle and see its fields. Try the usual curly brackets in println. {s1} It doesn't compile. Rectangle doesn't implement Display, the trait that the empty curly brackets use. The compiler points at the struct, and its note suggests another format: colon question mark. {s2} Numbers have one obvious way to be shown to a person. A struct doesn't. Commas or not? Curly brackets? All the fields? Rust won't guess, so a struct gets no Display unless you write one."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Printing with {:?} fails too",
  "vo": "So follow the note. Put colon question mark inside the curly brackets. That asks for the Debug format, meant for developers rather than users. {s1} Still an error, but a different one. Rectangle doesn't implement Debug either. This time the help is a concrete fix: annotate the struct with hash derive Debug, and it shows you exactly where the line goes. {s2} Rust can print debugging information, but a struct has to opt in."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "#[derive(Debug)]",
  "vo": "Add that one line, hash derive Debug, above the struct. Deriving means the compiler writes the Debug code for you. {s1} Now it runs, and prints rect one is Rectangle, then each field with its value, inside curly brackets. {s2} For bigger structs there's a roomier version: colon hash question mark. It puts each field on its own line."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "The dbg! macro",
  "vo": "Another way to look inside is the D-B-G macro. Wrap it around any expression. {s1} When the program runs, it prints the file, line and column, the expression's source, and its value: thirty times scale equals sixty. Then it hands that value back, so the width still gets sixty. {s2} Here it's given a reference to rect one, because D-B-G takes ownership of whatever you pass it, and you want to keep rect one. It prints the whole struct, pretty-printed. {s3} One more detail: D-B-G writes to standard error, while println writes to standard output, so its messages stay out of your program's real output."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Your turn: dbg! without the &",
  "vo": "Your turn. Drop the ampersand: D-B-G of rect one, with no reference, and then read rect one dot width. Does it compile? <gap 4> {s1} No. D-B-G took ownership of rect one, so it was moved, and reading its width afterwards is a borrow of a moved value. The compiler's help is exactly the fix from before: pass a reference instead."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "A method",
  "vo": "The area function only works on rectangles, so make that official: turn it into a method. {s1} Methods live in an impl block, short for implementation. Everything inside impl Rectangle belongs to the Rectangle type. {s2} A method's first parameter is always self, the instance it's called on. Here it's ampersand self, so the method borrows the rectangle. {s3} To call it, write the value, a dot, and the method's name: rect one dot area. Same answer, fifteen hundred."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "What &self means",
  "vo": "Ampersand self is shorthand. In full, it's a parameter named self of type reference to Self, with a capital S. Inside an impl block, capital Self means the type the block is for: here, Rectangle. {s1} There are three common forms. Ampersand self borrows the instance to read it, which is what most methods need. Ampersand mut self borrows it mutably, to change it. And plain self takes ownership. That's rare: it's for methods that turn the value into something else, so the caller can't use the original afterwards."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "Your turn: which receiver?",
  "vo": "Your turn. This method doubles the rectangle's width. Which receiver should replace the question marks: ampersand self, ampersand mut self, or self? <gap 4> {s1} Ampersand mut self. It changes a field, so it needs a mutable borrow. With plain ampersand self the compiler refuses: self is a shared reference, so it can't be written to. Plain self would compile, but it would take the rectangle away from the caller just to change one number. {s2} And the caller's variable has to be mutable too. Call it on a rect one declared without mut, and the compiler says it cannot borrow rect one as mutable."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "Why methods",
  "vo": "Why bother with methods, when functions worked? {s1} Partly it's less typing: inside the impl block, self already has a type, so you don't repeat Rectangle in every signature. {s2} But mostly it's organisation. Everything a Rectangle can do sits in one impl block, so someone using the type knows where to look, instead of hunting through the code for functions that happen to take one."
 },
 {
  "id": "F15",
  "ch": 3,
  "ti": "A method named like a field",
  "vo": "A method can even share a name with a field. Here, width is a method that says whether the width is greater than zero. {s1} Rust tells them apart by the parentheses. rect one dot width, with parentheses, calls the method. Without them, it's the field, thirty. {s2} Often a method with a field's name simply returns that field. That's called a getter, and it's useful because a field can be kept private while the method stays public, so other code can read the value but not change it."
 },
 {
  "id": "F16",
  "ch": 3,
  "ti": "No -> operator",
  "vo": "In C and C plus plus, calling a method needs two different operators: a dot on a value, and an arrow on a pointer, which dereferences it first. {s1} Rust has no arrow. When you write p one dot distance, Rust adds the ampersand for you, so the call means the same as the version with ampersand p one in parentheses. {s2} It's called automatic referencing and dereferencing. Because a method's receiver says whether it reads, changes or takes the value, Rust can add ampersand, ampersand mut, or a dereference, to make the call fit."
 },
 {
  "id": "F17",
  "ch": 3,
  "ti": "More parameters",
  "vo": "Methods can take more parameters after self. can hold asks whether another rectangle fits completely inside this one: it must be narrower and shorter. Here are three. Rect two is small; rect three is wider than rect one. {s1} The second parameter is just a normal parameter, other, a reference to a Rectangle. Borrowing it means main keeps rect two and rect three. {s2} Rect one can hold rect two: true. It can't hold rect three: false."
 },
 {
  "id": "F18",
  "ch": 3,
  "ti": "Your turn: can a rectangle hold itself?",
  "vo": "One more. Ask rect one whether it can hold itself. True or false? <gap 4> {s1} False. The comparisons are strictly greater than, so a rectangle never holds one of the same size, itself included. Whether that's right depends on what can hold should mean. If touching the edges should count, use greater than or equal instead. The code makes that choice silently, so it's worth making on purpose."
 },
 {
  "id": "F19",
  "ch": 4,
  "ti": "Associated functions",
  "vo": "Every function in an impl block is called an associated function, because it's associated with the type. And it doesn't have to take self at all. Without self, it's not a method: there's no instance to work on. {s1} square takes a size, and returns Self, which here means Rectangle, with both sides set to that size. {s2} You call it on the type, with two colons: Rectangle colon colon square of three gives a three by three rectangle. {s3} You've met these already: String colon colon from is one. Functions that build a new value are often called new, but that's only a convention. new isn't a keyword."
 },
 {
  "id": "F20",
  "ch": 4,
  "ti": ":: versus .",
  "vo": "So there are two ways to call something in an impl block. A type, two colons, and an associated function: Rectangle colon colon square. Or a value, a dot, and a method: rect one dot area. {s1} The two colons aren't special to impl blocks, either. They're the same path separator that reaches into modules, like standard colon colon f-m-t."
 },
 {
  "id": "F21",
  "ch": 4,
  "ti": "Several impl blocks",
  "vo": "One last detail. A type can have more than one impl block. Here area is in one, and can hold is in another. {s1} That's legal, and it means exactly the same as putting both in a single block. {s2} There's no reason to split them here. The pattern earns its keep later, once traits and generic types come into the picture."
 },
 {
  "id": "F22",
  "ch": 5,
  "ti": "The finished program",
  "vo": "Here's where we ended up. One struct that gives the two numbers a name. One derive line, so it can be printed while debugging. One impl block, with two methods and an associated function. And a main that just uses them. {s1} It prints fifteen hundred, true, because the three by three square fits inside, and the square itself, in Debug format."
 },
 {
  "id": "F23",
  "ch": 5,
  "ti": "Recap",
  "vo": "To recap. A struct turns loose values into one value with named parts. To print it while debugging, derive Debug, and use colon question mark, or the D-B-G macro, which hands the value back. Methods go in an impl block and take self: by reference to read, by mutable reference to change, or by value to consume. And functions without self are associated functions, called on the type with two colons. {s1} Data with names, and the behaviour that goes with it, all in one place."
 }
];
