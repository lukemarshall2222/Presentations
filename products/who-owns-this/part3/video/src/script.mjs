// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "A Window, Not a Copy";
export const SLUG = "a-window-not-a-copy";
export const CHAPTERS = ["Cold open","An index","String slices","Caught","Slices everywhere","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "The first word",
  "vo": "Here's a small programming problem. Write a function that takes a string of words separated by spaces, and returns the first word it finds. {s1} Given hello world, it should give back hello. And if there's no space at all, the whole string is one word, so it should give back the whole thing. {s2} The function only needs to look at the string, so it can borrow it rather than own it. But what should it return? That turns out to be the interesting part."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title and road map",
  "vo": "The answer is a slice: a reference to part of a value. {s1} First, we'll try returning a number, the position where the word ends, and see how that goes wrong. Then string slices, and how they fix it, so that a bug that used to show up at run time becomes a compile error. And finally, why slices turn up all over Rust: in string literals, in function parameters, and in arrays."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "First try: return an index",
  "vo": "Without slices, the natural thing to return is a number: the index where the first word ends, at the space. {s1} To look at the string byte by byte, as bytes turns it into an array of bytes. {s2} Then iter goes through them, and enumerate pairs each one with its index, as a tuple: i is the index, and item is a reference to the byte, which the ampersand in the pattern unpacks. {s3} If the byte is a space, written b followed by a space in single quotes, we return its index. {s4} If we never find one, the whole string is the word, so we return its length."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Walking the bytes",
  "vo": "Let's run it on hello world. That's eleven bytes, at positions zero to ten. {s1} The loop starts at zero: h, not a space. e, not a space. And so on, through the l's and the o. {s2} At position five, it finds the space, and returns five. So first word of hello world is five: the word is the bytes before position five. That's correct. The trouble is what happens next."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "The index goes stale",
  "vo": "Here, main saves the result, five, in word. {s1} Then it calls clear, which empties the String. word still holds five, but five no longer means anything: there's no word there any more. And this program compiles without a single complaint, because word is just a number, with no connection to s. Keeping them in sync is up to you. {s2} And it gets worse. A function for the second word would need to return two numbers, a start and an end, both of which can go stale in the same way."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Your turn: what happens?",
  "vo": "Your turn. Suppose that, after the String has been emptied, you use word to take the first five bytes of s, using the slice syntax we're about to meet. word is five, and s is empty. What happens? <gap 4> {s1} It compiles, because nothing ties word to s. But when it runs, the program panics: end byte index five is out of bounds for a string of length zero. At least it stops, rather than reading garbage. But the bug is only found when that line actually runs, maybe in front of a user."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "String slices",
  "vo": "A string slice is a reference to part of a String. Here's s, holding hello world. {s1} Ampersand s, with zero dot dot five in square brackets, is a slice of the bytes from zero up to five. The start is included, and the end isn't. So hello is a pointer to byte zero, and a length of five. {s2} And world is the slice from six to eleven: a pointer to byte six, and again a length of five. No text is copied. A slice is a window onto the String's own bytes."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Range shorthand",
  "vo": "The range syntax has some shorthand. {s1} If the slice starts at zero, you can leave the zero out: dot dot two means the same as zero dot dot two. {s2} If it runs to the end of the String, you can leave out the end: three dot dot means from three to the length. {s3} And leave out both, and you get a slice of the whole String."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Slices cut at characters",
  "vo": "One caution. Slice ranges count bytes, not letters, and Rust strings hold UTF-8 text, where some characters take more than one byte. Take hello, spelled with an accent on the e. That accented e takes two bytes, at positions one and two. {s1} Try to slice from zero to two, and the cut falls inside the accented e. The program panics: end byte index two is not a char boundary. {s2} A slice has to start and end between characters. To keep things simple, the examples here stick to plain ASCII text, where every character is one byte."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "first_word returns a slice",
  "vo": "Now let's rewrite first word to return a slice. {s1} The type of a string slice is written ampersand stir. {s2} The loop is the same, but when it finds the space, it returns a slice from the start up to that index, and if there's no space, a slice of the whole thing. What comes back is the word itself: a pointer into s and a length. Because it's a reference to s, the compiler knows it depends on s. A second word function would work the same way."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "The stale bug, caught",
  "vo": "Now try the same bug again: take the first word, clear the String, then print the word. {s1} This time it doesn't compile. Error E0502: cannot borrow s as mutable because it is also borrowed as immutable. {s2} It's the borrowing rule from before. word is a reference into s, and it's used in the print at the end. clear has to change the String, so it needs a mutable reference, and you can't have one while an immutable one is still in use. The bug that used to show up at run time, or not at all, is now caught before the program can even run."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Your turn: swap two lines",
  "vo": "Your turn. Same program, but the print now comes before the call to clear. Does it compile? <gap 4> {s1} Yes. word is last used in the print, so its borrow ends there, before clear needs its mutable reference. The two borrows don't overlap. It prints: the first word is hello. And then the String is emptied, with no slice left pointing into it."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "String literals are slices",
  "vo": "Remember string literals, the text written in quotes, that's stored inside the program itself? Now we can say exactly what they are. The type of s here is ampersand stir. {s1} A literal is a slice: a pointer to that text, wherever it sits in the program, and a length. And because ampersand stir is an immutable reference, that's why string literals can never be changed."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Take &str, accept more",
  "vo": "One more improvement. If first word takes ampersand stir instead of ampersand String, it can be used on both kinds of text. {s1} The body doesn't change at all. {s2} You can pass a slice of a String, part or all of it. And you can even pass a plain reference to a String, because Rust converts it to a slice for you, a feature called deref coercion. {s3} You can pass slices of literals too, and since a literal already is a string slice, you can pass the literal itself. All of these return hello."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Other slices",
  "vo": "Slices aren't only for strings. Here's an array of five numbers, and a slice of it from one up to three. {s1} Its type is ampersand, then i-thirty-two in square brackets: a slice of i-thirty-twos. And it holds two and three, as the assert confirms. {s2} It works the same way as a string slice: a pointer to the first element, and a length. On a sixty-four bit machine, both kinds of slice take sixteen bytes. You'll see slices of all sorts of collections."
 },
 {
  "id": "F16",
  "ch": 5,
  "ti": "Safe, and checked early",
  "vo": "Ownership, borrowing and slices work together. Every value has one owner, and is cleaned up when the owner goes. References let you use a value without owning it, under rules that rule out data races and dangling pointers. And slices let you refer to part of a value, safely tied to it. {s1} All of it is checked when the program is compiled. No garbage collector, and no hand-written frees. {s2} A window, not a copy."
 }
];
