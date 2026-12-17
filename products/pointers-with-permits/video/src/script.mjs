// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Pointers With Permits";
export const SLUG = "pointers-with-permits";
export const CHAPTERS = ["Cold open","Contracts, briefly","The list","Ghost permissions","The type invariant","The view","push_back","pop_front","push_front","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Who checks the unsafe block?",
  "vo": "Here's a line of Rust from a linked list. It takes a raw pointer, casts it, and dereferences it, inside an unsafe block. {s1} Inside that block, the compiler stops checking. You are promising, by hand, that the pointer isn't null, that it points at a link that is still alive, and that nothing else is using that link right now. Get any of that wrong, and the program has undefined behaviour. {s2} So who checks the promise? In this video, a verifier does. With Creu-zoh, each raw pointer comes with a permission, a value that only the proof can see, and every dereference has to show the right one."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: Pointers With Permits",
  "vo": "Pointers with permits. {s1} We'll take a linked list built on raw pointers and prove it correct in four moves. Give every pointer a permission. Tie the permissions to the pointers with an invariant. Describe the list as a plain sequence of values. And then verify its three methods."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Contracts, in thirty seconds",
  "vo": "First, a quick refresher on contracts. A contract sits on a function as attributes. Requires is what every caller must promise. Ensures is what the function promises back, and inside it, result names the value returned. {s1} The at sign is the view: the logical model of a value. For a machine integer, that's its mathematical value. For our list, it'll be the sequence of its elements. {s2} And a mutable borrow has two moments worth talking about. Star v is the value when the call starts. Hat v is the value when the borrow ends, after the function is done with it. So a contract can say exactly how a method changes its argument."
 },
 {
  "id": "F04",
  "ch": 2,
  "ti": "A queue with two ends",
  "vo": "Here's the data structure. A linked list is a chain of links. Each link holds a value, and a raw pointer to the next link. The last one's pointer is null. {s1} The list itself keeps two pointers: first, to the front link, and last, to the back one. {s2} With both ends in hand, push back and pop front each take constant time, so it makes a good queue, and push front is constant time too. But the last link is now reachable two ways, through last and through the link before it, and one of those paths has to change it. That kind of sharing is just what safe Rust rules out. So this list is written with raw pointers, and unsafe."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "Two structs",
  "vo": "In code, that's two structs. A link has a value of type T, and next, a const raw pointer to another link. The list has first and last, two more raw pointers. {s1} Any of these can be null. A null next marks the end of the chain, and an empty list has both first and last null. That's all the data there is at run time."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Three risky operations",
  "vo": "Each method has a pointer operation that the compiler can't check, and they come in three kinds. {s1} Push back allocates a link in a box, and turns it into a raw pointer with box into raw. Then it dereferences last, to update that link's next field. {s2} Pop front goes the other way. Box from raw turns the first pointer back into a box, so the link can be taken out, and the memory freed. {s3} In the starting code, each method is marked trusted, which tells Creu-zoh to take it on faith, without checking anything. To verify a method, you delete that marker, and then the proof has to go through."
 },
 {
  "id": "F07",
  "ch": 3,
  "ti": "A permission per pointer",
  "vo": "To check those operations, Creu-zoh uses ghost permissions. A permission is a token that goes with one pointer. For our links, its type is Perm of const Link of T. {s1} It holds two things. The ward is the pointer it protects. The val is the value that pointer points to: here, a whole link, with its value and its next pointer. {s2} And holding the permission is what lets you use the memory. To dereference a pointer, you have to show a permission, and its ward has to be that very pointer."
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "Two rules",
  "vo": "Two rules make permissions work. {s1} First, a permission can't be copied. There is exactly one for each pointer, so Rust's ordinary ownership rules now do the alias tracking: whoever holds the permission is the only one who can use the pointer. If you know separation logic, it's the points-to assertion, made into a Rust value. {s2} Second, permissions are ghost. They exist only for the proof. When the code is compiled normally, they're erased, so they cost nothing at run time."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Keep the permits in the list",
  "vo": "So the list needs somewhere to keep its permissions. A list is a sequence of links, so we keep a sequence of permissions, one for each link, in the same order. {s1} That's a new field, seek. Its type reads from the inside out: permissions for link pointers, in a Seek, the logical sequence type, all wrapped in Ghost, so the whole field is erased when the code is compiled. {s2} New has to fill it in. Seek new conjures an empty ghost sequence. It costs nothing, because it never exists at run time."
 },
 {
  "id": "F10",
  "ch": 4,
  "ti": "A type invariant",
  "vo": "Now the permissions and the pointers have to agree. Nothing in the types says that the first permission's ward is the first pointer, for example. We say it with a type invariant. {s1} You implement the Invariant trait: one logic function, invariant, that says what every well-formed list looks like. {s2} Creu-zoh then uses it automatically. A function that takes a list may assume the invariant on entry. A function that returns one must prove it on exit. And for a mutable borrow, it's assumed for the value at the start, and proved again for the value at the end. In between, inside the method, it's allowed to be broken for a while."
 },
 {
  "id": "F11",
  "ch": 4,
  "ti": "The empty case",
  "vo": "Here's the invariant. It has two cases, joined by or. {s1} The first is the empty list. The sequence of permissions is empty, and first and last are both null. Is null logic is the version of is null you can use in a specification. {s2} The second case covers every other list, and that's where the chain of links is described."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "The non-empty case",
  "vo": "When the list isn't empty, four things hold. {s1} First is the ward of the first permission. The star is there because ward returns a reference to the pointer, and we want the pointer itself. {s2} Last is the ward of the final permission, at index length minus one. {s3} The links are chained. For every i, the next field of link i, read through its permission's val, is the ward of permission i plus one. {s4} And the last link's next is null, so the chain ends where last says it does. Together, that's a precise picture of memory: these pointers, these links, in this order."
 },
 {
  "id": "F13",
  "ch": 5,
  "ti": "The view: just the values",
  "vo": "With the invariant in place, we can describe what a list means, without any pointers at all. That's the view. {s1} The View trait asks for a type and a function. The type is Seek of T, a sequence of values. The function takes the sequence of permissions, and maps each one to the value inside its link. {s2} So a list whose links hold three, one and four has the view three, one, four. Every contract from here on talks about that sequence, and never about memory."
 },
 {
  "id": "F14",
  "ch": 5,
  "ti": "The first method: new",
  "vo": "The simplest method is new. Its contract says the view of the result is the empty sequence. {s1} The proof is short. Seek starts empty, and both pointers are null, so the invariant's first case holds, and mapping over an empty sequence gives an empty sequence. That's our first verified method."
 },
 {
  "id": "F15",
  "ch": 6,
  "ti": "push_back: the contract",
  "vo": "Now push back. Its contract compares the list's view before and after the call. {s1} The view at the end, hat self, at, equals the view at the start, star self, at, with value added at the back. {s2} Adding at the back is called snock. It's cons spelled backwards, and cons adds at the front."
 },
 {
  "id": "F16",
  "ch": 6,
  "ti": "Logic, or ghost?",
  "vo": "One thing to watch for. Seek has two kinds of operations, and they aren't interchangeable. {s1} Logic functions, like snock, cons and tail, describe sequences. Each returns a new sequence, and they're what you write in contracts and invariants. {s2} Ghost functions, like push back, pop front and get mute, change a ghost sequence in place, inside ghost code. Writing push back in a contract won't work: it's a ghost method that takes the sequence by mutable reference. The contract needs snock. And the ghost methods are called by their plain names, len, get mute, push back, with no suffix."
 },
 {
  "id": "F17",
  "ch": 6,
  "ti": "push_back, change 1: allocate with a permit",
  "vo": "To prove the body, three things change, one for each pointer operation. The first is the allocation. Box into raw turns the box into a pointer, and keeps nothing else. {s1} Perm from box does the same at run time, but it also hands back the new link's permission, as a ghost value. Its contract says the permission's ward is the new pointer, and its val is the link we just built."
 },
 {
  "id": "F18",
  "ch": 6,
  "ti": "push_back, change 2: borrow through the permit",
  "vo": "The second change is the dereference. When the list isn't empty, push back reaches through last, to set that link's next field. {s1} Perm as mute does that, and it takes two arguments: the pointer, and a mutable borrow of its permission. The permission comes from a ghost block. Inside, we take the length of seek, subtract one, and get a mutable borrow of that entry. The suffix in one int makes the one a mathematical integer, which is what seek is indexed by. {s2} As mute has a precondition: the pointer must be the permission's ward. If the proof can't show that, the call doesn't verify."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "Pause: which permission?",
  "vo": "Here's a question. As mute needs the permission whose ward is self dot last. We passed the permission at index length minus one. How does the prover know that's the right one? <gap 4> {s1} From the invariant. Push back takes the list by mutable borrow, so the invariant is assumed at the start, and in the non-empty case it says that last is the ward of the permission at index length minus one. That's exactly the precondition of as mute."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "push_back, change 3: file the permit",
  "vo": "The third change files the new permission away. A ghost block pushes it onto the back of seek. Into inner takes it out of its Ghost wrapper, which is allowed inside ghost code. {s1} Here's the whole method. At run time, nothing has changed except the two Perm calls, and they compile back to the same raw pointer operations as before. Everything in the ghost blocks disappears."
 },
 {
  "id": "F21",
  "ch": 6,
  "ti": "Why push_back proves",
  "vo": "Why does it all hold at the end? Walk the two cases. {s1} If the list was empty, first and last both become the new pointer. Seek has one permission, whose ward is that pointer, and its link's next is null. That's the non-empty case, with one link. {s2} Otherwise, the old last link's next now points at the new link, which is exactly the ward of the new permission at the end of seek, and the new link's next is null. The chain is one link longer, and still well-formed. {s3} And the view, mapping each permission to its value, gains value at the end. That's snock."
 },
 {
  "id": "F22",
  "ch": 7,
  "ti": "pop_front: the contract",
  "vo": "Pop front returns an option, because the list might be empty. Its contract matches on the result. {s1} None means the list was empty at the start, and it's still empty at the end. {s2} Some x means the list wasn't empty, x was its first element, and what's left is the tail: the old sequence without its head. Tail is the logic function here, not the ghost pop front, for the same reason as snock."
 },
 {
  "id": "F23",
  "ch": 7,
  "ti": "pop_front: the body",
  "vo": "The body changes in two places. {s1} First, a ghost block pops the first permission off seek. We know there is one: first isn't null, so by the invariant, the list isn't empty. {s2} Second, box from raw becomes Perm to box. It takes the pointer and the permission, requires that the pointer is the permission's ward, and consumes the permission. The link comes out of the box, and the memory is freed. And since the permission is gone, nothing can use that pointer again."
 },
 {
  "id": "F24",
  "ch": 7,
  "ti": "Pause: why reset last?",
  "vo": "Look at the end of the body. If first is now null, last is set to null as well. Why does the proof need that line? <gap 4> {s1} Because the list just became empty. The invariant's empty case needs both pointers to be null. Without that line, last would still point at the link we just freed, and the invariant would fail at the end of the method."
 },
 {
  "id": "F25",
  "ch": 8,
  "ti": "push_front: same recipe",
  "vo": "Push front follows the same recipe. {s1} The contract says the view gains value at the front. That's cons. {s2} The body allocates a link whose next is the current first, with Perm new, which is just from box applied to a new box. It points first at the new link, and last too if the list was empty. And a ghost block pushes the new permission onto the front of seek."
 },
 {
  "id": "F26",
  "ch": 8,
  "ti": "Pause: no permit needed?",
  "vo": "Push front reads self dot first, and stores it in the new link. But it never asks seek for a permission. Why is that allowed? <gap 4> {s1} Because it never goes through that pointer. Copying a raw pointer is always safe. Only reading or writing the memory behind it needs a permission. And the invariant still holds: the new link's next is the old first, which is the ward of the old first permission, now at index one."
 },
 {
  "id": "F27",
  "ch": 9,
  "ti": "What was proved",
  "vo": "So what did we get? {s1} Every unsafe operation in the list, the dereference and both box conversions, now goes through a permission, and Creu-zoh has proved each one's precondition. No null pointers, no use after free, no unchecked aliasing. {s2} On top of that, the contracts are a full functional spec: the list behaves as a queue of values. {s3} And none of the proof machinery survives compilation. The ghost field and the ghost blocks are erased, so the verified list runs exactly like the unverified one."
 },
 {
  "id": "F28",
  "ch": 9,
  "ti": "The recipe",
  "vo": "Here's the recipe, for any pointer structure. Give each pointer a permission. Keep the permissions next to the pointers, and tie the two together with an invariant. Describe the structure with a view. Then swap each raw pointer operation for the version that takes a permission. {s1} Pointers, with permits."
 }
];
