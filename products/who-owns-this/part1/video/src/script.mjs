// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "One Owner at a Time";
export const SLUG = "one-owner-at-a-time";
export const CHAPTERS = ["Cold open","Stack and heap","The rules","The String type","Move","Clone and Copy","Functions","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Three ways to give memory back",
  "vo": "Every program that runs asks for memory, and sooner or later it has to give it back. There are three ways to do that. {s1} Some languages have a garbage collector, which keeps looking, while your program runs, for memory that nothing uses any more. {s2} Others leave it to you. You ask for memory, and you free it yourself. Forget, and you leak. Free it too early, and something is still using it. Free it twice, and that's a bug too. {s3} Rust takes a third way. It follows a small set of rules, the compiler checks them, and if any rule is broken, the program doesn't compile. Nothing extra runs while your program does."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title and road map",
  "vo": "This is about ownership: the set of rules Rust uses to manage memory, and the reason it needs no garbage collector. {s1} First, where values live: the stack and the heap. Then the three rules. Then what happens when you assign a value to another variable, which is called a move. Then clone and Copy. And finally, what happens to values that go into and out of functions."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "The stack",
  "vo": "Your program has two places to keep values while it runs. The first is the stack. Think of a stack of plates: you put new ones on top, and you take them off the top. Last in, first out. Adding is called pushing, and removing is called popping. {s1} Everything on the stack has a fixed size that's known when the program is compiled. Anything whose size isn't known, or might change, has to go somewhere else. {s2} When you call a function, its arguments and its local variables are pushed onto the stack. When it returns, they're popped off again."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "The heap",
  "vo": "The second place is the heap, and it's less tidy. To put data there, you ask for a certain amount of space. {s1} The memory allocator finds a free spot that's big enough, marks it as in use, and hands you back a pointer: the address of that spot. That's called allocating. It's like arriving at a restaurant: you say how many you are, and the host finds a table that fits. {s2} A pointer always has the same size, so the pointer itself can live on the stack. When you want the data, you follow it."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Why the difference matters",
  "vo": "The difference matters for speed. Pushing onto the stack is quick, because the spot is always the top. Allocating takes more work: the allocator has to search for space, and keep its books for next time. {s1} Reading is slower on the heap too, because you have to follow a pointer, and processors work best on data that sits close together, the way a waiter takes every order at one table before moving to the next. {s2} Keeping track of which code is using which heap data, not making needless copies of it, and freeing what's no longer needed: those are the problems ownership solves. Its main job is managing the heap."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "The three rules",
  "vo": "Here are the rules. Keep them in mind, because everything else follows from them. {s1} Each value in Rust has an owner: a variable that's responsible for it. {s2} There can only be one owner at a time. {s3} And when the owner goes out of scope, the value is dropped, and anything it holds on the heap is freed."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Scope",
  "vo": "Rule three talks about scope: the stretch of a program where a name is valid. Take a pair of curly brackets. {s1} The variable s comes into scope at its let, and it's valid from that point on. {s2} At the closing bracket, the scope ends, and s is no longer valid. So far, this is just like most languages. What's new is what Rust does at that closing bracket."
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "A string that can grow",
  "vo": "To see ownership at work, we need a value that lives on the heap. A string literal, like hello in quotes, doesn't: its text is written into the program itself, so it's fast, but it can never change, and its contents have to be known when you compile. {s1} For text you only learn while the program runs, like something a user types, Rust has the String type. String from hello makes one. Because its text lives on the heap, it can grow: push stir appends more text to it. {s2} Printing it gives hello, world."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Freed at the closing brace",
  "vo": "A String needs memory from the allocator while the program runs, and that memory has to be given back. Asking is the easy part: String from does it for you. {s1} Giving it back is the hard part. Exactly one free for every allocation: not zero, not two, and not too soon. {s2} Rust's answer is that the memory goes back when the variable that owns it goes out of scope. At the closing bracket, Rust calls a special function named drop, and drop returns the String's memory. If you know C plus plus, it's the pattern called R-A-I-I."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "What a String is made of",
  "vo": "So what is a String, exactly? It has three parts, and they sit on the stack: a pointer to the text, a length, and a capacity. On a sixty-four bit machine, that's twenty-four bytes. {s1} The pointer leads to the heap, where the bytes themselves live: h, e, l, l, o, at positions zero to four. {s2} The length is how many bytes the text is using right now: five. The capacity is how many bytes the String has received from the allocator: here, also five. They can differ, but for ownership it's the pointer that matters."
 },
 {
  "id": "F11",
  "ch": 4,
  "ti": "Integers are copied",
  "vo": "Now, what happens when one variable is assigned to another? With integers, it's what you'd guess. Bind five to x, then copy the value in x into y. {s1} You get two variables, both five, and both on the stack. An integer has a fixed, known size, so copying one is trivial."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "Assigning a String copies three parts",
  "vo": "Now the same thing with a String. It looks just the same, so you might expect a copy of the text. {s1} Here's what actually happens. The three parts on the stack, the pointer, the length and the capacity, are copied into s-two. {s2} The bytes on the heap are not. Both pointers lead to the same five bytes. Copying the heap data as well would make every assignment slower the longer the text gets."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "Your turn: what goes wrong?",
  "vo": "Both s-one and s-two reach the same closing bracket, and when a variable goes out of scope, its String is dropped. If Rust did nothing special here, what would go wrong? <gap 4> {s1} Both would be dropped, and both would free the same memory. That's called a double free. It's one of the classic memory bugs, and it can corrupt memory and open security holes."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "A move",
  "vo": "So Rust does do something special. After s-two is set to s-one, Rust treats s-one as no longer valid. {s1} When the closing bracket comes, there's only one owner left, s-two, so the memory is freed exactly once. {s2} Copying the pointer, the length and the capacity might sound like a shallow copy. But because the first variable is invalidated too, Rust calls it a move: s-one was moved into s-two. That also means Rust never makes a deep copy on its own, so any copying it does automatically is cheap."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Using a moved value",
  "vo": "What if you try to use s-one after the move anyway? {s1} The program doesn't compile. Error E0382: borrow of moved value, s-one. The compiler points at three places: where s-one was created, as a String, which doesn't implement Copy; where the value was moved; and where you tried to use it afterwards. {s2} Today's compiler also suggests a way out: if you really do want two Strings, clone it, as long as the cost is acceptable. More on clone in a moment."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "Assigning drops the old value",
  "vo": "The same rules cover giving a variable a brand new value. Here, s owns hello, and then it's given a new String, ahoy. {s1} Nothing refers to hello any more, so Rust drops it right there, at the assignment, and its memory is freed straight away, not at the end of the scope. A quick test with a type that prints when it's dropped confirms the order. {s2} The program prints ahoy, world."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "clone: a real copy",
  "vo": "If you do want a deep copy, with its own heap bytes, you ask for it with clone. {s1} Now s-two gets a new allocation, holding its own copy of hello, and both variables stay valid. {s2} So this prints s-one equals hello, s-two equals hello. And that's the point of making it a call you can see. When you read clone in code, you know that some work is being done, and that it might be expensive."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "Copy: values that live on the stack",
  "vo": "But wait. With integers, setting y to x left x perfectly usable, and there was no clone. Why? {s1} Types like integers have a known size and live entirely on the stack, so a copy is quick, and there's no difference between deep and shallow. Rust marks such types with a special trait called Copy. If a type is Copy, assigning it copies it, and the original stays valid. {s2} The Copy types include all the integer types, like u-thirty-two; bool; the floating-point types, like f-sixty-four; char; and tuples, as long as everything inside is Copy. A tuple of two i-thirty-twos is Copy. A tuple of an i-thirty-two and a String is not, so it moves."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "Your turn: which ones still work?",
  "vo": "Your turn. After b is set to a, you use a again. For which of these types of a does that still compile? An i-thirty-two. A tuple of an f-sixty-four and a char. A String. Or a tuple of an i-thirty-two and a String. <gap 4> {s1} The first two. An i-thirty-two is Copy, and so is a tuple whose parts are all Copy. A String moves. And the tuple with a String inside moves too, because one part that isn't Copy is enough. The compiler gives the same error as before: borrow of moved value."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "Copy and drop do not mix",
  "vo": "One more rule about Copy. A type that needs something done when it's dropped, like freeing memory, can't be Copy. Here's a small type that asks for both. {s1} The compiler refuses, with error E0184: the trait Copy cannot be implemented for this type, because the type has a destructor. That makes sense. If copies were made freely, which one would run the clean-up, and how many times?"
 },
 {
  "id": "F21",
  "ch": 6,
  "ti": "Passing a value moves it",
  "vo": "Passing a value to a function works just like assigning it: the value either moves or is copied. {s1} Here, s is passed to takes ownership. Its value moves into the parameter, some string, so s is no longer valid in main. Use it after the call, and the program won't compile. {s2} x is passed to makes copy, but an i-thirty-two is Copy, so x is copied, and you can keep using it. {s3} Now the drops. some string goes out of scope at the end of takes ownership, so that's where the String's memory is freed. At the end of main, x goes out of scope, and so does s, but s was moved, so nothing happens."
 },
 {
  "id": "F22",
  "ch": 6,
  "ti": "Returning moves it out",
  "vo": "Returning a value moves it too. gives ownership makes a String, yours, and returns it, so ownership moves out of the function and into s-one. {s1} takes and gives back takes s-two, which moves in as a string, and then returns it, which moves it out again, into s-three. {s2} At the end of main, s-three and s-one are dropped and freed. s-two was moved, so nothing happens to it. The pattern is the same every time: assigning moves a value, and a value with heap data is dropped when its owner leaves scope, unless it was moved somewhere else first."
 },
 {
  "id": "F23",
  "ch": 6,
  "ti": "Handing it back is tedious",
  "vo": "So what if a function only needs to look at a value? Under these rules, it would have to give it back. Here, calculate length takes the String, measures it, and returns a tuple: the String itself, plus its length, so that main can carry on using it. {s1} It works. But it's a lot of ceremony for something you'd do all the time. Rust has a feature for exactly this: letting a function use a value without taking ownership of it. It's called borrowing."
 },
 {
  "id": "F24",
  "ch": 7,
  "ti": "One owner",
  "vo": "Here's the whole picture. Every value has one owner, and when the owner goes out of scope, the value is dropped and its memory is freed: once, and at a place you can see in the code. {s1} Assigning or passing a value moves it, and the old name can't be used any more. Call clone when you want a real copy. And small values that live on the stack are Copy, so they're simply copied. {s2} One owner at a time. The compiler checks it all, and nothing extra runs while your program does."
 }
];
