// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "In Order, Nothing Lost";
export const SLUG = "in-order-nothing-lost";
export const CHAPTERS = ["Cold open","Gnome sort","The promise","The loop invariant","Any ordered type","What the tick means","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Two ways to sort",
  "vo": "Here's a sort. Three, one, two goes in, and one, two, three comes out. Clearly right. {s1} Here's another. Three, one, two goes in, and zero, zero, zero comes out. That's in order too. Every element is at most the next one. But it's obviously wrong: it threw the input away. {s2} So a correct sort makes two promises, not one. The output is in order, and nothing was lost or made up along the way. To prove a sort correct, you have to write down both."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: In Order, Nothing Lost",
  "vo": "In this video we'll prove a sorting function correct, with Creu-zoh, a verifier for Rust. {s1} First the algorithm, a tiny one. Then the promise, written as a contract. Then the loop, which needs some help before the proof goes through. And last, how to make it sort any ordered type, not just numbers."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Gnome sort",
  "vo": "The algorithm is gnome sort. Picture a garden gnome walking along a row of flower pots, with an index, n, for where it stands. It's one while loop over a mutable slice of u-sizes. {s1} If the gnome is at the start, or the pot behind it is no bigger than the one in front, everything so far is in order, and it steps forward. {s2} Otherwise the two are out of order. It swaps them, and steps back, to check the swapped pot against the one before it."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "A run on 3, 1, 2",
  "vo": "Let's run it on three, one, two. At the start, n is zero, so it steps forward. {s1} Now it compares three with one. They're out of order, so it swaps them and steps back to zero. From there it steps forward again, and this time one and three are in order, so it moves on. {s2} Three and two are out of order: swap, step back. One and two are fine, step forward. Two and three are fine, step forward. {s3} Now n equals the length. The loop condition fails, the loop ends, and the slice is sorted."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "Contracts in one breath",
  "vo": "First, the language of contracts, in one breath each. In Creu-zoh, a contract is a set of attributes above the function. Requires is a precondition: what every caller must promise. Gnome sort doesn't need one: any slice will do. {s1} Ensures is a postcondition: what the function promises back. That's where both of our promises go. {s2} And the at sign is the view. It turns a Rust value into a mathematical one. For a slice, v at is the sequence of its elements, with no machine limits, and v at, index i, is element i."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Going in, coming out",
  "vo": "Gnome sort doesn't return anything. It changes the slice it borrows. So the promise is about two versions of that slice. {s1} In a contract, v at means the slice as it is when the function is called. Here, three, one, two. {s2} And hat v, written with a caret, means its final value: the slice as the caller gets it back, when the borrow ends. Creu-zoh models every mutable borrow this way, as a current value plus a final one. Both of our promises are about hat v."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "In order",
  "vo": "Here's the first promise. {s1} Read it left to right. For all i and j, where i is at least zero, i comes before j, and j is inside the slice. The double arrow means implies. {s2} Then the element of the final slice at position i is at most the element at position j. Any two positions you pick, the earlier element is no bigger. That's exactly what in order means."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Pause: is in order enough?",
  "vo": "A quick question. Is that promise enough on its own? Can you think of a wrong function that keeps it? <gap 4> {s1} Easily. A function that writes zero into every position leaves the slice in order. So does one that copies the first element everywhere. Neither one sorts anything. The first promise says nothing about which elements are there."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Nothing lost",
  "vo": "So here's the second promise: the final slice is a permutation of the original one. {s1} Permutation of has a precise meaning. Two sequences are permutations of each other when they have the same length and every value appears the same number of times in both. Three, one, two and one, two, three: one of each. {s2} The cheating sort fails it. Zero appears three times in its output, and not at all in the input. With both promises written, the contract is complete."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Compiles, but no proof yet",
  "vo": "With the contract written, the project compiles: dash dash only equals coma checks the contract without trying to prove it. {s1} But a full cargo creu-zoh run fails. The postconditions aren't proved. {s2} The reason is the loop. The provers don't simulate a loop pass by pass. As far as they're concerned, a loop could do anything to the slice it changes, unless you tell them what stays true. That's the job of a loop invariant."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "What an invariant is",
  "vo": "An invariant is a statement about the loop's variables that's true every time the loop is about to test its condition. Creu-zoh checks two things. {s1} First, that it holds when the loop is entered. {s2} Second, that one pass of the body, starting from any state where the invariant holds and the condition is true, ends in a state where it holds again. {s3} In return, after the loop, you get to assume the invariant, plus the fact that the condition is now false. That's all the provers know about the loop, so the invariant has to say enough."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "In order, so far",
  "vo": "The invariant has two clauses, and each mirrors one of the promises. The first is in order, but only so far. {s1} It's the same formula as before, about the current slice, v at, with one change: j stops at n, not at the end. So it says the first n elements are in order. {s2} That's exactly what the gnome keeps true. Everything behind it is sorted, and everything from n onwards hasn't been sorted yet."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "A snapshot of the input",
  "vo": "The second clause says nothing was lost so far. But lost compared to what? Inside the loop, v has already changed. We need a name for the slice as it was before the loop. So before the loop, take a snapshot. {s1} A snapshot is purely logical. It can be read in contracts and invariants, but not by the program. At run time it's nothing at all: it takes no space and does no work. {s2} Here old v is a snapshot of a mutable borrow. Star old v opens the snapshot, a second star follows the borrow, and the at sign gives the sequence. The shorter old v at is accepted too."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "Nothing lost, so far",
  "vo": "Now the second clause reads naturally: the current slice is a permutation of the old one. {s1} Why does it stay true? The only line that changes the slice is the swap, and Creu-zoh's standard library gives swap a contract: both indices must be in bounds, and the final slice is the old one with those two elements exchanged. {s2} Creu-zoh's library also proves that any exchange is a permutation, and permutations chain. So after any number of swaps, the slice is still a permutation of the input."
 },
 {
  "id": "F15",
  "ch": 3,
  "ti": "The annotated loop",
  "vo": "Here's everything together: two promises above the function, a snapshot, and the two invariant clauses written just above the while. {s1} When the gnome steps forward, the prefix grows by one. The prefix was in order, and the new pot is at least the one before it, so the longer prefix is in order too. That last step uses transitivity, which the provers know about numbers. {s2} The proof also covers the bounds. Every index must be in range and n must never go below zero. That works because n equals zero is tested first: when it's true, the right side isn't evaluated, so n minus one is only computed when n is positive."
 },
 {
  "id": "F16",
  "ch": 3,
  "ti": "Pause: why does a step back keep the prefix sorted?",
  "vo": "Your turn. After a swap, n goes down by one. Why are the first n elements still in order? <gap 4> {s1} Because the swap didn't touch them. It only exchanged the elements at n minus one and n. After the step back, the prefix stops just before those two, so it's exactly the part that was already sorted, unchanged."
 },
 {
  "id": "F17",
  "ch": 3,
  "ti": "After the loop",
  "vo": "After the loop, the provers know the invariant, and that the condition is false, so n is at least the length. {s1} Sorted up to n, with n at least the length, means the whole slice is sorted. And a permutation of the input is the second promise word for word. Those are the two postconditions. {s2} Run cargo creu-zoh again, and every goal is proved: the two promises, the invariant on entry and on each pass, every index, and every subtraction."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "Any ordered type",
  "vo": "So far it only sorts u-sizes. Let's make it sort any type that can be compared. {s1} In Rust, totally ordered types implement Ord. That's what makes the comparison in the code work. {s2} Creu-zoh asks for two more things. The type must have a deep model, and that model's type must implement Ord Logic. Ord is about what the program runs. Ord Logic is about what less-or-equal means inside a contract."
 },
 {
  "id": "F19",
  "ch": 4,
  "ti": "Two kinds of less-or-equal",
  "vo": "Why two? Because there are really two less-or-equals. In the code, a less-or-equal b calls the type's Ord implementation, which is ordinary code someone wrote. In a contract, less-or-equal has to be a genuine mathematical order, with laws the provers can use, like transitivity, which the forward step needed. That's Ord Logic. {s1} The deep model connects the two. It maps each value to a logical model, and Creu-zoh's standard library specifies the comparison in code: its answer is the comparison of the two deep models. {s2} For integers, the deep model is just the number, which is why the u-size version never mentioned it."
 },
 {
  "id": "F20",
  "ch": 4,
  "ti": "The contract, generalized",
  "vo": "In the contract and the invariant, the comparisons change to match. Instead of comparing two elements, compare their deep models. Nothing else changes, and the proof goes through as before. {s1} You can also take the deep model of the whole slice, which is the sequence of its elements' models, and state sortedness about that in one go. {s2} And for your own structs, Creu-zoh can derive a deep model, and derive Ord Logic for it, so your types can be sorted and proved too."
 },
 {
  "id": "F21",
  "ch": 5,
  "ti": "If it returns",
  "vo": "So what exactly did the tick prove? That if gnome sort returns, the slice is in order and nothing was lost. {s1} Notice the if. By default, Creu-zoh proves this kind of conditional promise, called partial correctness. It doesn't promise that the function returns at all. A loop that ran forever would satisfy the contract. {s2} You can ask for more. Add check terminates to the function, and Creu-zoh also has to prove termination. For a loop, that means a variant: a quantity that strictly decreases on every pass, and can't decrease forever."
 },
 {
  "id": "F22",
  "ch": 5,
  "ti": "Pause: why not n?",
  "vo": "One last question. Why can't n be the variant? Or the length minus n? <gap 4> {s1} Because neither one moves in one direction. N goes up when the gnome steps forward and down when it swaps, and the length minus n does the opposite. A variant has to shrink on every single pass. Finding one that does is a nice challenge, and it's where termination proofs get interesting."
 },
 {
  "id": "F23",
  "ch": 6,
  "ti": "Three ingredients",
  "vo": "Let's recap. To prove a sort, you need three ingredients. {s1} A two-part contract about the final value: in order, and a permutation of the input. {s2} A loop invariant that mirrors it, so far: a sorted prefix, and a permutation of a snapshot taken before the loop. {s3} And to sort any type, a logical order: a deep model whose type implements Ord Logic, linked to the comparison your code actually runs."
 },
 {
  "id": "F24",
  "ch": 6,
  "ti": "In order, nothing lost",
  "vo": "Eleven lines of Rust, a handful of lines of specification, and a proof that holds for every slice you could ever pass in, not just the ones you'd think to test. {s1} If it returns, the slice is sorted, and every element that went in came back out. {s2} In order, and nothing lost."
 }
];
