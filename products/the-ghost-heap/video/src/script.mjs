// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). Written forms here; src/spoken.mjs gives the voice its forms.
// Scene ids: S<chapter><nn>. The outline's slide x-y for each is in `slide`.
export const CHAPTERS = [
  'Cold open', 'Ghost blocks', 'The rules', 'Ghost<T> and tokens', 'Ghost data', 'Close',
];
export const SCENES = [
  // 0 · Cold open
  { id: 'S0001', ch: 0, slide: '1-1', vo: `{log} A snapshot freezes a value for the proof. But some proofs need a value that changes: a counter, a log of what happened, a permission handed from one function to the next. {move} Each call adds to it, and then passes it on. That's ownership and borrowing, the parts of Rust a snapshot doesn't have. {frozen} A frozen value can't be handed on like this.` },
  { id: 'S0002', ch: 0, slide: '1-2', vo: `{floors} The ghost heap. Ghost code in Creusot. {title} Real Rust, checked by the compiler, that never runs. {stops} We'll open a ghost block, see the rules that keep it harmless, meet the ghost type, and then the data ghost code works with.` },

  // 1 · Ghost blocks
  { id: 'S0101', ch: 1, slide: '2-1', vo: `{code} Here a ghost block starts with the value fifty, doubles it in a second ghost block, and a proof assertion checks that it's a hundred. {pale} What makes it ghost? {expand} In the compiled program, every ghost block sits behind if false. The compiler still type-checks it and borrow-checks it, so it's real Rust. It just never runs. {up} And the block's value comes back wrapped, as a Ghost<T>.` },
  { id: 'S0102', ch: 1, slide: '3-1', vo: `{fn} A ghost block may only call functions marked #[check(ghost)]. {call} add_one is ordinary code with a contract and that marking, so a real program can run it, and ghost code can call it too. {bad} A function that's only marked to terminate isn't enough. Calling it from a ghost block is an error.` },

  // 2 · The rules
  { id: 'S0201', ch: 2, slide: '4-1', vo: `{prog} Every rule for ghost code comes from one principle. {wipe} Delete every ghost block, and the program must behave exactly the same. {r1} So ghost code must terminate: a ghost loop that never ended would hang the version of the program the proof is about. {r2} It may call only ghost functions. {r3} It may read real data only by copying it, since taking a real value would move it away from the program. {r4} And it may write only ghost data. Writing a real variable, or jumping out with return or break, would change what the program does.` },
  { id: 'S0202', ch: 2, slide: '4-2', vo: `{q} A ghost block takes v, a vector of i32s. Is that accepted? <gap 4> {a} It isn't. A vector isn't copy, so this would move it out of the real program. Creusot rejects it.` },

  // 3 · Ghost<T> and tokens
  { id: 'S0301', ch: 3, slide: '5-1', vo: `{below} A Ghost<T> holds a T in a second heap that only ghost code can reach. From the real program, it's a value of size zero. {pass} Ordinary code may hold one, pass it to a function and return it, but never look inside, and never make one. {q} Ordinary code writes *g = 3, on a Ghost<i32>. Is that accepted? <gap 4> {a} That's rejected too: a dereference of a ghost variable in program context. Creating one, or taking its contents out, is refused the same way. {up} Only ghost code goes up there, and from there the view of g reads its value.` },
  { id: 'S0302', ch: 3, slide: '6-1', vo: `{new} A ghost value can be a permission. Making a PCell also hands back a ghost Perm. {read} To read the cell, you show the Perm, shared. {write} To write it, you hand over the Perm itself, as a borrow you can write through. {second} One writable Perm at a time means one writer at a time. The borrow checker enforces that, {free} and it costs nothing, because the Perm doesn't exist when the program runs.` },

  // 4 · Ghost data
  { id: 'S0401', ch: 4, slide: '7-1', vo: `{vec} Why not just use a vector in ghost code? A vector lives in real memory, so its length can never pass usize::MAX. {fill} A ghost vector would have no such limit. Push past the edge, and a proof could show the length is at most usize::MAX, and also more than it. {cap} So pushing onto a vector isn't a ghost function at all.` },
  { id: 'S0402', ch: 4, slide: '8-1', vo: `{seq} Ghost code uses the mathematical structures instead: sequences, finite maps and finite sets. {push} A ghost sequence grows with push_back, like a vector, but it's the sequence itself, with no size limit and no view needed. {len} Its length is just len(). {names} At this version the names are plain. There's no push_ghost or len_ghost: the ghost methods are push_back and len.` },
  { id: 'S0403', ch: 4, slide: '8-2', vo: `{q} Inside a ghost block, can you push onto a vector? <gap 4> {a} Not at this version. Pushing onto a vector isn't a ghost function. A ghost sequence and push_back take its place.` },
  { id: 'S0404', ch: 4, slide: '9-1', vo: `{int} In ghost code you can use mathematical integers directly, with the int suffix: 2int, 3int. {line} They never overflow, so the arithmetic is the arithmetic of the proof. Ghost lengths and indices are integers like these. {loop} And a ghost loop is allowed, as long as it carries a variant, because it must end.` },

  // 5 · Close
  { id: 'S0501', ch: 5, slide: '10-1', vo: `{recap} So: a ghost block is real Rust, checked by the compiler, and never run. It must terminate, call only ghost functions, read only copies, and write only ghost data. {ghost} A Ghost<T> lives in the ghost heap, where ordinary code can pass it on but never open it. And ghost code works with sequences, maps, sets and integers with no limit. {close} Snapshots remember. Ghost code computes, with all of Rust's rules, and then it disappears.` },
];
