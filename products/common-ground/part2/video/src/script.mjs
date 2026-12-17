// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "The Last Line Returns";
export const SLUG = "the-last-line-returns";
export const CHAPTERS = ["Cold open","Functions and expressions","if","Loops","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "One semicolon",
  "vo": "Here's a function that adds one to a number. It takes an i32, promises to give back an i32, and its body is x plus one, followed by a semicolon. {s1} It doesn't compile. Mismatched types: the function should give back an i32, and instead it gives back a pair of empty parentheses. And the help line says: remove this semicolon. {s2} One semicolon is the whole difference. By the end, you'll know exactly why, and the reason says a lot about how Rust is built."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title and road map",
  "vo": "The Last Line Returns: functions, expressions and control flow in Rust. {s1} Four stops. Functions and their parameters. Then the idea that ties everything together: statements and expressions, and how a function gives back a value. Then if, which turns out to be an expression too. And last, Rust's three kinds of loop."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Functions",
  "vo": "A function starts with fn, then a name, parentheses, and a body in curly brackets. main is the one every program starts from. {s1} Rust names functions and variables in snake case: all lower case, with underscores between words. {s2} Here main calls another function, which is only defined further down. That's fine. Rust doesn't care about order in the file, only that the function is defined somewhere the caller can see. {s3} Run it, and it prints hello, world, then another function."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Parameters",
  "vo": "Functions can take parameters: names in the signature, each with a type. {s1} The type isn't optional. You must write it for every parameter. That's a deliberate trade. With the types fixed at a function's edges, the compiler almost never needs annotations anywhere else, and its error messages can point at exactly what went wrong. {s2} Strictly, the parameters are the names in the definition, value and unit label, and the arguments are the actual values in a call, five and the letter h. People use the two words loosely, and that's fine. {s3} It prints: the measurement is five h."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Statements and expressions",
  "vo": "Now the idea behind that semicolon. Rust code is made of statements and expressions. A statement performs an action and gives back no value. Writing let y equals six is a statement, and so is a whole function definition. {s1} An expression evaluates to a value. Six is an expression. So is five plus six, calling a function, calling a macro, and even a block in curly brackets. {s2} They nest: the six in let y equals six is an expression, sitting inside a statement. And most of Rust is expressions."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "let has no value",
  "vo": "So a let statement has no value, and you can't use it as one. Try to bind x to the result of let y equals six. {s1} The compiler says it expected an expression, and found a let statement. The note mentions the one place a let can appear inside an expression, the condition of an if or a while, which is a different feature. {s2} This is where Rust differs from languages like C or Ruby. There, an assignment gives back the value it assigned, so x equals y equals six sets both. In Rust, a let has nothing to give back."
 },
 {
  "id": "F07",
  "ch": 1,
  "ti": "Blocks are expressions",
  "vo": "A block in curly brackets is an expression too. Here a block makes an x of three, then ends with x plus one. {s1} Notice that last line has no semicolon. It's an expression, and the whole block takes its value. {s2} So y is four. Put a semicolon after an expression, and it becomes a statement, with no value to give."
 },
 {
  "id": "F08",
  "ch": 1,
  "ti": "Your turn: one more semicolon",
  "vo": "Your turn. The same block, but now x plus one ends with a semicolon. What is y, and does the print still work? <gap 4> {s1} y is the unit value, the empty parentheses: the block's last line is now a statement, so the block has nothing to give. And the print doesn't compile. The unit value can't be printed with plain curly brackets, because it doesn't implement Display."
 },
 {
  "id": "F09",
  "ch": 1,
  "ti": "Return values",
  "vo": "Functions can give back values. {s1} The type of the value goes after an arrow: five returns an i32. {s2} And its body is just the number five, with no semicolon. That's a complete function. The value of the last expression in the body is the return value. {s3} So x is five. You can also leave a function early, with the return keyword and a value, but most functions simply end with the expression they give back."
 },
 {
  "id": "F10",
  "ch": 1,
  "ti": "The semicolon, explained",
  "vo": "Now back to the start. The body of plus one was x plus one, with a semicolon. The semicolon turns that expression into a statement, and a statement has no value. So the body has no final expression, and its value is the unit value, the empty parentheses. But the signature promised an i32: mismatched types. {s1} Take the semicolon away, and x plus one is the last expression. Its value is returned, and the program prints six. The last line returns."
 },
 {
  "id": "F11",
  "ch": 1,
  "ti": "Comments",
  "vo": "A quick word on comments. Two slashes start a comment, which runs to the end of the line, and the compiler ignores it. {s1} For a comment over several lines, each line needs its own two slashes. {s2} A comment can sit at the end of a line of code. {s3} But more often you'll see it on its own line, just above the code it's about. Rust has one more kind, doc comments, written with three slashes, for describing code to the people who will use it."
 },
 {
  "id": "F12",
  "ch": 2,
  "ti": "if",
  "vo": "Now control flow. An if expression checks a condition. If it's true, one block runs, and if it isn't, the else block runs. {s1} number is three, three is less than five, so: condition was true. {s2} Change number to seven, and it prints condition was false. {s3} The condition must be a bool. Write if number, and Rust won't guess what you meant: mismatched types, expected bool, found integer. Unlike some languages, it won't treat a number as true or false. {s4} If you mean not zero, write that: number not equal to zero."
 },
 {
  "id": "F13",
  "ch": 2,
  "ti": "else if",
  "vo": "To check several conditions, chain them with else if. number is six. {s1} Six divided by four leaves two, so the first condition is false. {s2} Six divided by three leaves nothing, so this arm runs: number is divisible by three. {s3} And then Rust stops. Six is also divisible by two, but that arm is never checked. Only the first true condition runs. {s4} A long chain of else ifs gets hard to read. For that, Rust has a more powerful way to branch, called match."
 },
 {
  "id": "F14",
  "ch": 2,
  "ti": "if in a let",
  "vo": "Because if is an expression, it can sit on the right of a let. Here number gets five if the condition is true, and six if not. Each arm is a block, the blocks evaluate to their last expressions, and the whole if takes the value of the arm that ran. {s1} It prints five. {s2} But both arms must have the same type. Make the else arm the string six, and the compiler objects: if and else have incompatible types. A variable has one type, fixed when compiling, and the compiler can't know in advance which arm will run."
 },
 {
  "id": "F15",
  "ch": 2,
  "ti": "Your turn: a missing else",
  "vo": "Your turn. n is one if x is positive, and minus one if it's negative. Does this compile? <gap 4> {s1} No. The compiler says if may be missing an else clause. When x is zero, neither arm runs, and an if with no else evaluates to the unit value. n can't be an integer some of the time and the unit value the rest. Add an else with a zero, and it compiles."
 },
 {
  "id": "F16",
  "ch": 3,
  "ti": "loop",
  "vo": "Rust has three kinds of loop. The first is plain loop, which runs its body over and over, forever, until you tell it to stop. {s1} Run this and it prints again, and again, and again, until you press control C, which interrupts the program. {s2} Inside a loop, the keyword break stops the loop, and continue skips the rest of this pass and goes back to the top for the next one."
 },
 {
  "id": "F17",
  "ch": 3,
  "ti": "A value out of a loop",
  "vo": "A loop can also hand back a value. Say you retry something until it succeeds, and you want the result. Here the counter goes up by one each pass, until it reaches ten. {s1} Then break comes with a value: counter times two. That becomes the value of the whole loop expression, and it's bound to result. {s2} The result is twenty. {s3} break leaves only the loop it's in. To leave the whole function, from inside any loop, use return."
 },
 {
  "id": "F18",
  "ch": 3,
  "ti": "Loop labels",
  "vo": "With loops inside loops, break and continue apply to the innermost one. To aim at an outer loop, give it a label. {s1} A label is a single quote and a name, here counting up. The outer loop counts up, and the inner loop counts remaining down from ten. {s2} When remaining hits nine, the plain break leaves only the inner loop, and the outer loop goes round again: count one, remaining ten, nine. {s3} But once count reaches two, break counting up leaves both loops at once, and the program prints end count equals two."
 },
 {
  "id": "F19",
  "ch": 3,
  "ti": "while",
  "vo": "Often a loop should run while some condition holds. You could build that from loop, if, else and break, but it's common enough to have its own keyword: while. While the number isn't zero, print it, and count down. {s1} Three, two, one, liftoff. {s2} When the condition turns false, the loop ends. It saves all the nesting you'd need to write the same thing with loop and break."
 },
 {
  "id": "F20",
  "ch": 3,
  "ti": "while over an array, then for",
  "vo": "You can walk through an array with while and an index. Start at zero, and keep going while the index is less than five. {s1} It works: ten, twenty, thirty, forty, fifty. But it's fragile. Shrink the array and forget to change the five, and the program panics. And every a index is checked against the length while the program runs. {s2} A for loop is the better tool. For each element in a: one pass per element, no index to get wrong, and no way to run past the end. Change the array, and the loop still fits."
 },
 {
  "id": "F21",
  "ch": 3,
  "ti": "Ranges",
  "vo": "for also works with ranges, when a loop should run a set number of times. {s1} One dot dot four is a range from one up to, but not including, four: one, two, three. {s2} rev reverses it. So this counts three, two, one, liftoff, with no counter to manage. {s3} That's why most Rust programmers reach for a for loop, even where a while would work."
 },
 {
  "id": "F22",
  "ch": 3,
  "ti": "Your turn: count down",
  "vo": "Last one. For n in two dot dot five, reversed, print n and a space. What does it print? <gap 4> {s1} Four, three, two. The range stops before five, so it's two, three, four, and rev runs it backwards."
 },
 {
  "id": "F23",
  "ch": 4,
  "ti": "The last line returns",
  "vo": "So, a recap. Functions write their types at the edges, for parameters and the return value, and give back the value of their last expression. A semicolon turns an expression into a statement, with no value. if is an expression too: its condition is a bool, and its arms share one type. And there are three loops: loop until you break, while a condition holds, and for, over each element or a range. {s1} Some things to try with what you know now. Convert temperatures between Fahrenheit and Celsius. Compute the nth Fibonacci number. Or print the words of a song with a repeating verse, using a loop. {s2} The Last Line Returns."
 }
];
