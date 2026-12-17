// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Borrow, Don't Take";
export const SLUG = "borrow-dont-take";
export const CHAPTERS = ["Cold open","References","Mutable references","Readers and writers","Dangling references","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Must you hand it back?",
  "vo": "Here's a function that only wants to know how long a String is. Under Rust's ownership rules, passing the String in moves it, so the function has to hand it back along with its answer, in a tuple. Every function that looks at a value would need the same ceremony. {s1} There's a better way. Put an ampersand in front of the type, and in front of the argument when you call it, and the function can look at the String without taking it. {s2} main keeps its String, and the function returns just the length."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title and road map",
  "vo": "That ampersand makes a reference, and this is all about references. {s1} First, what a reference is, and why using one is called borrowing. Then the fact that references are read-only by default. Then mutable references, which can change what they point to. Then the rule that limits them: many readers, or one writer. And last, why a reference in Rust can never point at memory that's already gone."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "A reference",
  "vo": "Here's the full version. main makes s-one, and passes ampersand s-one to calculate length, whose parameter has the type ampersand String: a reference to a String. {s1} A reference is like a pointer: an address you can follow to reach data that some other variable owns. Here, s points at s-one, and s-one points at the heap. {s2} On a sixty-four bit machine, a reference to a String is just eight bytes, a single address. Unlike a raw pointer, though, a reference is guaranteed to point at a valid value for as long as it lives. The program prints: the length of hello is five."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Borrowing",
  "vo": "What happens when s goes out of scope at the end of calculate length? {s1} Nothing. s doesn't own the String, so there's nothing to drop. The String still belongs to s-one, and main can keep using it. And because the function never took ownership, it doesn't have to give anything back. {s2} Creating a reference is called borrowing. It's like borrowing something from a person: you can use it, and when you're done, you give it back. You never owned it."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "Try to change a borrowed value",
  "vo": "So what if a function tries to change something it borrowed? Here, change takes a reference to a String, and tries to push more text onto it. {s1} It doesn't compile. Error E0596: cannot borrow some string as mutable, because it's behind an ampersand reference. Just as variables are immutable by default, so are references. You can't change something you've only borrowed to look at. {s2} The compiler also says how to fix it: make it a mutable reference."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "A mutable reference",
  "vo": "To allow it, three things change. {s1} s itself has to be mutable, so it's declared with let mut. {s2} The call passes ampersand mut s, a mutable reference, and the parameter's type is ampersand mut String. That makes it clear, at the call and in the signature, that this function will change the value it borrows. {s3} Now it compiles, and printing s afterwards gives hello, world."
 },
 {
  "id": "F07",
  "ch": 3,
  "ti": "One writer at a time",
  "vo": "Mutable references come with one big restriction. If you have a mutable reference to a value, you can't have any other reference to it at the same time. Here, r-one and r-two are both mutable references to s, and both are used. {s1} Error E zero four nine nine: cannot borrow s as mutable more than once at a time. The compiler shows where the first mutable borrow happens, where the second one happens, and where the first is used afterwards, which is what makes the two overlap."
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "Why: data races",
  "vo": "Why so strict? Because it rules out a whole class of bugs called data races. A data race happens when three things are true at once. {s1} Two or more pointers reach the same data at the same time. {s2} At least one of them is writing to it. {s3} And nothing keeps those accesses in order. {s4} The result is undefined behaviour, and races are notoriously hard to track down, because they depend on timing and often vanish when you look for them. Rust won't compile code that could have one."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Your turn: does this compile?",
  "vo": "Your turn. Here, r-one is a mutable reference to s, made inside its own pair of curly brackets. After them, r-two is another mutable reference to s. Does this compile? <gap 4> {s1} Yes, it does. r-one goes out of scope at its closing bracket, so by the time r-two is made, there's only ever one mutable reference at a time. Curly brackets are one way to make a new scope, and so to allow several mutable references, just not simultaneous ones."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Readers and a writer",
  "vo": "A similar rule covers mixing the two kinds. Here, r-one and r-two are ordinary references, and that's fine: any number of them can exist at once. But r-three is a mutable reference, made while the other two are still in use. {s1} Error E0502: cannot borrow s as mutable, because it is also borrowed as immutable. And again the compiler points at the later use of r-one that makes the borrows overlap."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Many readers, or one writer",
  "vo": "So the rule is: many readers, or one writer. Any number of ordinary references is fine, because nobody who is only reading can affect anyone else's reading. One mutable reference on its own is fine too. {s1} What isn't allowed is both at once. The people reading don't expect the value to change under them, and a writer could change it, or even make it move to a new place on the heap, as a growing String sometimes does."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "A reference lasts until its last use",
  "vo": "Now here's code that does compile, even though it has both kinds of reference. r-one and r-two are made and printed, and then r-three, a mutable reference, is made and printed. {s1} The key is that a reference's scope doesn't run to the closing bracket. It starts where the reference is made and lasts until the last time it's used. r-one and r-two are last used in the first print. {s2} So by the time r-three is made, they're finished, and the borrows never overlap. The compiler can see this, even before the end of the scope."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "Your turn: one line moved",
  "vo": "Your turn. r-one reads s. Then r-three, a mutable reference, pushes an exclamation mark onto it. Then r-one is printed. Does this compile? <gap 4> {s1} No. r-one is used in the last line, so its borrow lasts until then, and that overlaps r-three. Error E0502 again: cannot borrow s as mutable because it is also borrowed as immutable. If it were allowed, r-one would be reading a String that changed under it."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "A dangling reference",
  "vo": "In languages with pointers, it's easy to make a dangling pointer: one that points at memory that has already been freed, or handed to someone else. Here's an attempt in Rust. dangle makes a String, s, and returns a reference to it. {s1} But s is created inside dangle, so at dangle's closing bracket, s goes out of scope and is dropped, and its memory is freed. {s2} The reference we return would point at nothing valid. In Rust, that never gets past the compiler."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "The compiler catches it",
  "vo": "Here's what the compiler says. Error E0106: missing lifetime specifier. Lifetimes are a topic of their own, but the key line is the help underneath: this function's return type contains a borrowed value, but there is no value for it to be borrowed from. {s1} The compiler also suggests the fix: return an owned value instead. Return the String itself, and ownership moves out to the caller, so nothing is freed, and nothing dangles."
 },
 {
  "id": "F16",
  "ch": 5,
  "ti": "The rules of references",
  "vo": "So here are the rules of references. {s1} At any given time, you can have either one mutable reference to a value, or any number of immutable ones, but not both. {s2} And references must always be valid: a reference can never outlive the value it points to."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "Checked before it runs",
  "vo": "Every one of these mistakes is found when the program is compiled, not when it's running in front of a user. The part of the compiler that does it is called the borrow checker. {s1} So far, every reference has pointed at a whole value. But what if you only want part of one, like the first word of a sentence? That's a different kind of reference, with a story of its own. {s2} Borrow, don't take."
 }
];
