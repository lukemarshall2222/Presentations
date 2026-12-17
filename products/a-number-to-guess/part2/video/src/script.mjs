// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Too Big, Too Small";
export const SLUG = "too-big-too-small";
export const CHAPTERS = ["Cold open","A secret number","Comparing","Text to number","Again and again","Bad input","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "It listens, but it can't judge",
  "vo": "Here's a small Rust program. It asks for a guess, reads a line from the keyboard into a string, and prints it back. Its Cargo dot toml already lists one dependency: rand, a widely used crate for random numbers. {s1} It can listen, but it can't judge. To become a guessing game, it needs three more things: a secret number, a way to compare a guess against it, and a loop that asks again until the player wins."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title and road map",
  "vo": "Too Big, Too Small. {s1} Five stops: a secret number, comparing a guess with it, turning text into a number, asking again and again, and coping with input that isn't a number at all."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Pick a secret",
  "vo": "Picking a secret takes two lines. {s1} rand colon colon thread R-N-G gives us a random number generator. It's local to the current thread of execution, and the operating system seeds it. {s2} On it, we call gen range with a range: from one up to a hundred. The result is our secret number. {s3} One caution: this is how rand zero point eight spells it, the version in our Cargo dot toml. The newer zero point ten calls the same things R-N-G and random range."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "A trait brings methods",
  "vo": "Now the first line. gen range is a method of a trait called R-N-G. A trait describes a set of methods that different types can share. And a trait's methods can only be called when the trait is in scope; that's what use rand colon colon R-N-G does. {s1} Leave it out, and the compiler stops: no method named gen range. Then it explains: items from traits can only be used if the trait is in scope, and it shows the exact line to add. Traits are a big topic of their own. For now: when a crate's examples bring a trait in, do the same."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Your turn: does the range include 100?",
  "vo": "That range, one dot dot equals a hundred, includes both ends: one and a hundred. Now drop the equals sign. Could gen range of one dot dot a hundred ever return a hundred? <gap 4> {s1} No. Two dots on their own exclude the end, so that range stops at ninety-nine. It's the equals sign that brings a hundred in."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Peek while testing",
  "vo": "While building the game, it helps to see the secret. One temporary line prints it, and every run picks a different number. {s1} And how would you discover a trait called R-N-G, or what gen range expects? cargo doc dash dash open builds reference pages for every crate your project depends on, and opens them in your browser."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Ordering: three answers",
  "vo": "Next, comparing. Another use line brings in Ordering, from the standard library. Ordering is an enum, a type whose value is one of a fixed set of variants, and it has three: Less, Greater and Equal. {s1} Anything that can be put in order has a method called C-M-P. guess dot C-M-P, with a reference to the secret number, returns an Ordering: Less if the guess is smaller, Greater if it's bigger, Equal if they match."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "match: one arm per answer",
  "vo": "To act on the answer, we use match. {s1} A match is made of arms. Each arm has a pattern, an arrow, and the code to run if the value fits that pattern. Here there's one arm per variant: Less prints too small, Greater prints too big, Equal prints you win. {s2} Rust checks the arms in order, runs the first one that matches, and then the match is done. And the compiler insists that every variant has an arm, so no case can be forgotten."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "One guess, walked through",
  "vo": "Walk through one guess. Say the player types fifty, and the secret is thirty-eight. {s1} Fifty compared with thirty-eight is Greater. {s2} The first arm's pattern is Less. That doesn't match, so it's skipped. {s3} The next is Greater. It matches, so its code runs and prints too big. The match is finished; the last arm is never even looked at."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "It doesn't compile",
  "vo": "But this version doesn't compile. Mismatched types: expected a reference to a String, found a reference to an integer. {s1} Rust has a strong, static type system, and it infers types where it can. guess was made with String new, so it's a String. The secret is some kind of integer; with nothing else to go on, Rust picks I-thirty-two, a signed thirty-two-bit number. {s2} A string can't be compared with a number. The text the player typed has to become a number first."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "One new line",
  "vo": "The fix is one new line, right after reading: let guess, colon U-thirty-two, equals guess dot trim, dot parse, dot expect. {s1} Notice it says let guess again. Rust allows that. The new guess shadows the old one: from here on, the name guess means the number, and the string is out of sight. {s2} Shadowing is handy exactly here, when converting a value from one type to another. There's no need for two names like guess str and guess num."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "trim",
  "vo": "Start with trim. Remember, the string holds whatever was typed, plus the newline from the Enter key. trim removes whitespace from both ends, and that includes the newline. Type two spaces, seven, six, and Enter, and trim leaves just seven six. {s1} On Windows, Enter adds a carriage return before the newline. trim removes both."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "parse, guided by a type",
  "vo": "Then parse, which converts a string into another type, such as a number. But which number type? parse can't tell on its own, so we say: colon U-thirty-two, an unsigned thirty-two-bit integer, a good fit for a small positive number. Rust has others, like I-thirty-two and U-sixty-four. {s1} That annotation does double duty. guess is now a U-thirty-two, and it's compared with the secret number, so Rust infers that the secret is a U-thirty-two as well. Both sides match. {s2} Parsing can fail, so parse returns a Result too, and expect handles it the same way as before: if it's Ok, you get the number, and if it's an Err, the program stops with please type a number."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "It runs",
  "vo": "Run it. This time the secret is twenty-three. Type a couple of spaces and seventy-six. trim cleans it up, parse makes it a number, and the game says: you guessed seventy-six. Too big. {s1} And notice the blank line that used to follow you guessed has gone. guess is a number now, with no newline inside it."
 },
 {
  "id": "F15",
  "ch": 3,
  "ti": "Your turn: what if you type -5?",
  "vo": "Your turn. What happens if the player types minus five? <gap 4> {s1} The program stops. A U-thirty-two is unsigned: it has no room for a minus sign. So parse fails with an invalid digit, and expect stops the program with our message. A number that's simply too big, like five billion, fails too, with a different reason: positive overflow."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "loop",
  "vo": "To let the player try again, wrap everything from the prompt to the match in loop. loop repeats its body forever. {s1} Now the player can guess and guess. Fifty, too small. Forty, too small. Even a right answer just says you win, and asks again. {s2} So how do you stop? Control C interrupts the program. Or type quit: it isn't a number, so parse fails and expect stops the program. That works, but only by accident."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "break",
  "vo": "For winning, there's break. The Equal arm becomes a block, in curly brackets, so it can do two things: print you win, then break. break leaves the loop. {s1} Nothing comes after the loop in main, so main ends, and with it, the program."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "Bad input: ask again",
  "vo": "Quitting by accident shouldn't be possible. Instead of crashing when parse fails, the game should ignore the bad input and ask again. So expect is replaced by a match on parse's Result. {s1} If it's Ok, the pattern Ok of num pulls out the number inside, and that arm's value, num, is what guess becomes. {s2} If it's Err, the underscore matches any error, whatever is inside, and continue skips straight to the next round of the loop: a fresh prompt."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "A full game",
  "vo": "Here's a real game, with the secret still showing: thirty-three. Eight, too small. Sixty-three, too big. {s1} Then foo. It's not a number, so it's ignored: no crash, just another prompt. Thirty-three. You win, and the program ends. {s2} One last edit: delete the line that prints the secret. Otherwise, it's not much of a game."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "The whole game",
  "vo": "And that's the whole game, about thirty lines. {s1} All four jobs are here. Pick a secret, once, before the loop. Then, every round, read a guess and turn it into a number, compare it with the secret, and repeat, until the player wins."
 },
 {
  "id": "F21",
  "ch": 5,
  "ti": "Your turn: when the input runs out",
  "vo": "One last question. Instead of typing a number, the player presses Control D, which closes the input. What does the finished game do? <gap 4> {s1} It spins forever. With no input left, read line returns Ok with zero bytes, and guess stays empty. An empty string can't be parsed as a number, so continue asks again, and again: hundreds of thousands of prompts a second. {s2} The fix goes a step beyond the usual game. Keep the number of bytes that read line returns, and if it's zero, break."
 },
 {
  "id": "F22",
  "ch": 6,
  "ti": "Every line earns its place",
  "vo": "Look back at what one small game needed. Variables, mutable only when marked. Shadowing, to turn text into a number under the same name. Result, handled with expect, or with a match. An enum and a match, for comparing. A crate from outside, and a trait to call its methods. And a loop, with break to finish and continue to carry on. {s1} About thirty lines, and every one earns its place."
 }
];
