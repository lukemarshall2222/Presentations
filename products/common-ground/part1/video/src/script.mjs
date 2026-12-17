// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Bound to a Name";
export const SLUG = "bound-to-a-name";
export const CHAPTERS = ["Cold open","Names","Numbers","Groups","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "A mistake that never runs",
  "vo": "Here's a tiny program. It sets x to five, prints it, then sets x to six and prints it again. In most languages that's fine. {s1} In Rust, it doesn't build. The compiler says you can't assign twice to an immutable variable. {s2} So this mistake never runs. There's no program yet, and no bug to chase later. That's the habit to get used to: a lot of what goes wrong in other languages is caught here, before anything runs."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title and road map",
  "vo": "Bound to a Name: how Rust handles variables, and the types of the values they hold. {s1} Three stops. First, names: let, mut, constants and shadowing. Then numbers: the integer and floating-point types, and what happens when a number gets too big. And last, groups of values: tuples and arrays."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Immutable by default",
  "vo": "Let's read that error properly, because Rust errors are worth reading. {s1} It points at the first assignment, let x equals five. {s2} Then at the line that tries to change it. A variable made with plain let is immutable: once a value is bound to the name, it stays. {s3} And it suggests the fix: add mut. {s4} Why make immutable the default? Picture one piece of code that assumes a value never changes, and another that changes it, but only sometimes. That bug is miserable to track down. When Rust says a value won't change, it really won't, so you don't have to keep track of it yourself."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "mut",
  "vo": "Add mut, and the program builds. It prints five, then six. Mutability is still useful, and sometimes it's the clearest way to write something. {s1} And mut is more than permission. Anyone reading the code sees it on the declaration and knows to expect this value to change further down."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Constants",
  "vo": "Constants are values that can never change, and they're declared with const instead of let. Here's one: three hours in seconds, a u32, sixty times sixty times three. {s1} Four differences from an immutable variable. You can never add mut to a constant. You must write its type. It can live in any scope, including outside every function, so the whole program can see it. And its value must be a constant expression, something the compiler can work out itself. {s2} Try to set one from an ordinary variable, and you get attempt to use a non-constant value in a constant. {s3} By convention constants are written in upper case, with underscores between words. Writing sixty times sixty times three, instead of ten thousand eight hundred, keeps the meaning on the page, and gives you one place to change it."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Shadowing",
  "vo": "You can also declare a new variable with the same name as an old one. Rust programmers say the first is shadowed by the second. {s1} Here x starts as five. {s2} Then let x equals x plus one makes a new x, six, which covers the old one. {s3} Inside the curly brackets, another let makes another x: six times two, twelve. {s4} But that x belongs to the inner block. When the block ends, it's gone, and x is six again. So the program prints twelve, then six."
 },
 {
  "id": "F07",
  "ch": 1,
  "ti": "Your turn: what does it print?",
  "vo": "Your turn. x is two, then a new x is x times three, then inside some braces, x plus one. What does the last line print? <gap 4> {s1} Six. Two times three is six. The seven exists only inside the braces, and it's gone by the time we print."
 },
 {
  "id": "F08",
  "ch": 1,
  "ti": "Shadowing is not mut",
  "vo": "Shadowing isn't the same as mut, in two ways. Each let makes a new variable that's still immutable afterwards. And because it's a new variable, it can have a new type. Say you read some spaces from the user, then want to store how many there were. The first spaces is a string, the second is a number, and you don't need two names. {s1} Try that with mut, and you're changing one variable's value, so the type can't change. The compiler says mismatched types: it expected a string slice, and found a u-size."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Every value has one type",
  "vo": "Rust is statically typed: the compiler must know the type of every variable before the program runs. Usually it works the type out for you. But sometimes many types are possible. Turning the text forty two into a number could give an i32, a u32, a float, and more. {s1} So here the compiler stops and asks: type annotations needed. {s2} Add colon u32 after the name, and now it knows which type to produce."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Integer types",
  "vo": "Integers come in twelve types. The letter says signed or unsigned: i for integers that can be negative, u for ones that can't. The number says how many bits. {s1} With n bits, a signed type holds from minus two to the n minus one, up to two to the n minus one, minus one. So an i8 runs from minus a hundred and twenty eight to a hundred and twenty seven. An unsigned type holds zero up to two to the n, minus one: a u8 is zero to two fifty five. {s2} i-size and u-size are the size of the machine's word: sixty four bits on a sixty-four-bit computer."
 },
 {
  "id": "F11",
  "ch": 2,
  "ti": "Writing numbers",
  "vo": "You can write integers several ways. Underscores are just for reading: ninety eight underscore two two two is ninety eight thousand two hundred and twenty two. Zero x f f is hexadecimal, two fifty five. Zero o seven seven is octal, sixty three. Zero b is binary. And b, quote, A, is the byte value of the letter A, sixty five, which is always a u8. You can also add a type to the end, like fifty seven u8. {s1} If you're not sure which type to use, the default for integers is i32, and for indexing into a collection you'll use u-size."
 },
 {
  "id": "F12",
  "ch": 2,
  "ti": "When a number is too big",
  "vo": "A u8 holds zero to two fifty five. So what happens when x is two fifty five, and you add one? {s1} In a debug build, which is what cargo run gives you, Rust checks. The program panics, which means it stops with an error: attempt to add with overflow. {s2} In a release build, built with the release flag, there's no check. The number wraps around, the way an odometer does, and two fifty six becomes zero. No crash, but almost certainly a wrong answer. Relying on that wrapping is considered a bug. {s3} And if the compiler can already see the overflow, say x is a constant, it won't build the program at all."
 },
 {
  "id": "F13",
  "ch": 2,
  "ti": "Say what you mean",
  "vo": "If overflow is possible, say what you want instead. The standard library gives every integer type four families of methods. Take two fifty u8 plus ten. {s1} wrapping add wraps around on purpose, in every build: four. {s2} checked add gives back None when the result doesn't fit, so you have to handle that case. {s3} overflowing add gives you the wrapped value and a flag: four, and true for it overflowed. {s4} And saturating add stops at the limit: two fifty five."
 },
 {
  "id": "F14",
  "ch": 2,
  "ti": "Your turn: wrap it",
  "vo": "Try one. Two hundred u8, wrapping add a hundred. What do you get? <gap 4> {s1} Forty four. Two hundred plus a hundred is three hundred, and wrapping takes away two fifty six. Checked add would have given None, and saturating add, two fifty five."
 },
 {
  "id": "F15",
  "ch": 2,
  "ti": "Floats and arithmetic",
  "vo": "For numbers with a decimal point there are two types, f32 and f64. The default is f64: on modern hardware it's about as fast, and more precise. All the usual arithmetic works on every number type. Five plus ten, fifteen. Fifty six point seven divided by thirty two point two, about one point seven six. {s1} But integer division throws away the fraction, rounding toward zero. So minus five divided by three is minus one, not minus two. {s2} The remainder, written with percent, keeps the sign of the number on the left: forty three remainder five is three, and minus forty three remainder five is minus three."
 },
 {
  "id": "F16",
  "ch": 2,
  "ti": "bool and char",
  "vo": "Two more simple types. A bool is true or false, and takes one byte. You'll mostly meet it in conditions. {s1} A char is a single Unicode value, and takes four bytes, so it can hold far more than plain English letters: a z, a mathematical double-struck Z, an emoji. {s2} Write chars in single quotes; double quotes are for strings. {s3} One caution: a char is one Unicode scalar value, and what a person thinks of as one character isn't always one of those. Text handling comes with its own surprises, for another time."
 },
 {
  "id": "F17",
  "ch": 3,
  "ti": "Tuples",
  "vo": "Now groups of values. A tuple bundles a fixed number of values, and they can have different types: here an i32, an f64 and a u8. {s1} To get the parts out, you can destructure it with a pattern: let x, y, z equals tup. Now y is six point four. {s2} Or reach in with a dot and a position, counting from zero: tup dot zero is five hundred. {s3} And the tuple with nothing in it has a name of its own, unit, written as empty parentheses. It's the value of an expression that has no other value, which will matter soon."
 },
 {
  "id": "F18",
  "ch": 3,
  "ti": "Arrays",
  "vo": "An array also holds several values, but every one has the same type, and the length is fixed. {s1} Its type is written with the element type, a semicolon, and the length: an array of five i-thirty-twos. {s2} The same notation builds an array of repeats: three, semicolon, five, is five threes. {s3} Arrays live on the stack, and suit data whose size never changes, like the twelve months of the year. If you need something that can grow, that's a vector, which lives on the heap. And if you're unsure which to use, it's probably a vector."
 },
 {
  "id": "F19",
  "ch": 3,
  "ti": "Past the end",
  "vo": "What if you index past the end? This program asks the user for an index, then prints that element. {s1} Type three, and it prints four. {s2} Type ten, and the program panics: index out of bounds, the length is five but the index is ten. The last line never runs. {s3} Rust checks every index like this against the length while the program runs, because it can't know what a user will type. In many low-level languages there's no check, and you'd quietly read memory that isn't yours. Rust stops instead. {s4} And if the bad index is right there in the code, like a ten written directly, the compiler rejects it before the program even runs."
 },
 {
  "id": "F20",
  "ch": 3,
  "ti": "Your turn: name the type",
  "vo": "Last one. A tuple holding an array of one and two, the letter x in single quotes, and true. What's its type? <gap 4> {s1} A tuple of: an array of two i-thirty-twos, since integers default to i32; a char, because of the single quotes; and a bool."
 },
 {
  "id": "F21",
  "ch": 4,
  "ti": "What the compiler knows",
  "vo": "So, a quick recap. Names are bound with let, and stay put unless you write mut; constants never change; and shadowing makes a new variable under an old name. Every number has one type, and when it overflows you either get a panic, a wrap, or the behaviour you chose. Tuples and arrays group values, with fixed sizes. {s1} And the thread through all of it: most mistakes stop at the compiler, and the rest stop the program, before they can do quiet damage. {s2} Bound to a Name."
 }
];
