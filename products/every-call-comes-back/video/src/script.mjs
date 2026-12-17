// Every Call Comes Back: narration, one scene per slide of OUTLINE.md (slide x-y in `slide`).
// Written forms here; src/spoken.mjs gives the voice its spellings. {cue} marks an animation beat;
// <gap N> is a silent countdown (pause and predict).
// Scene ids: S<chapter><nn>.
export const CHAPTERS = ['Cold open', 'Why', 'Checked code', 'Variants', 'The graph', 'Types and traits', 'Traits', 'Close'];

export const SCENES = [
  // 0 · Cold open
  { id: 'S0001', ch: 0, slide: '1-1', vo: `{card} Here is a logic function that promises false. {throw} Its proof looks easy: falso returns whatever falso returns. {tile} So every call hands off to another call, and nothing ever comes back. {rose} If a definition like that counted, it would prove false, and then every proof would be worthless.` },
  { id: 'S0002', ch: 0, slide: '1-2', vo: `{back} So before Creusot proves anything about a definition, it asks one question: does every call come back? {title} Termination in Creusot. {stops} Why it matters, how you show it, what's forbidden, and what traits make harder.` },

  // 1 · Why
  { id: 'S0101', ch: 1, slide: '2-1', vo: `{three} Three kinds of code, three rules. {logic} Logic functions must terminate, or a definition like falso could prove anything. {ghost} Ghost code must terminate too: it's erased from the build, and erasing it must never change what the program does. A ghost loop that never ended would do exactly that. {ord} Ordinary code is your choice. By default, a proof says: if this function returns, its result is right. That's partial correctness. {tot} Add check terminates, and the proof says more: it returns, and its result is right. That's total correctness.` },

  // 2 · Checked code
  { id: 'S0201', ch: 2, slide: '3-1', vo: `{code} Here's the price of that "if". This function loops forever, then would return one. Its contract says the result is forty-two. {q} Does it verify, by default? <gap 4> {ans} It does. It never returns, so "if it returns, the result is forty-two" is true. Partial correctness can't tell this function from a correct one. {tag} Add check terminates, and Creusot rejects it before any proof: a terminating function can't contain a loop without a variant.` },
  { id: 'S0202', ch: 2, slide: '4-1', vo: `{rules} A function marked check terminates must follow three rules. {r1} It can't call a function that isn't marked to terminate. {r2} It can't recurse without a variant. {r3} And it can't loop without one either. {var} Give f a variant, x, and it's accepted. x gets smaller with every call, and the provers check that it does.` },
  { id: 'S0203', ch: 2, slide: '4-2', vo: `{ring} Mutual recursion is different: f1 calls f2, f2 calls f3, and f3 calls f1 again. {crack} Creusot rejects it outright, even when it would end, and it shows you the whole cycle, one call at a time. Mutual recursion isn't supported yet.` },

  // 3 · Variants
  { id: 'S0301', ch: 3, slide: '5-1', vo: `{water} A variant is anything that can't go down forever. {uint} A u32 can't: each call takes it one step lower, and at zero there's nowhere left to go. {int} A mathematical integer could go down forever, so it only counts while it stays at zero or above. {pair} A pair counts as smaller when its first part drops, or when the first part stays and the second drops. That's the shape of most nested loops.` },
  { id: 'S0302', ch: 3, slide: '5-2', vo: `{tag} And when a function ends for reasons Creusot can't follow, there's trusted terminates: trust me, this one returns. {call} It isn't checked, so it's your responsibility. But terminating code is allowed to call it.` },

  // 4 · The graph
  { id: 'S0401', ch: 4, slide: '6-1', vo: `{dots} To find recursion, Creusot draws every definition as a dot, and every mention of one definition in another as an arrow. {flat} A dot with no loop through it is fine, as long as what it points to is fine. {raise} A loop of arrows is a recursive group, and what happens next depends on what's in it. {labels} Functions in a group need variants. Types in a group have to pass a different test.` },

  // 5 · Types and traits
  { id: 'S0501', ch: 5, slide: '7-1', vo: `{peano} Peano is a recursive type that's fine: each successor holds a smaller Peano, down to Zero, like a list. {L} L is different. An L contains a function whose input is another L. {mirror} So you can feed an L to itself, and build a contradiction without writing any recursion at all. {q} Does Creusot accept the type L? <gap 4> {ans} It rejects it as an illegal recursive type: L occurs under Mapping, in the one place that isn't allowed.` },
  { id: 'S0502', ch: 5, slide: '7-2', vo: `{map} A recursive type may appear only as contents, never as the input of a function. Mapping is marked positive in its result, but not in its argument, and in L, the L is the argument. {list} This list, written as a struct, is accepted: Option holds its contents directly. {trust} For types Creusot can't see into, trusted positive says the same thing as a promise. Like every trusted annotation, it isn't checked.` },
  { id: 'S0503', ch: 5, slide: '8-1', vo: `{two} The same danger comes in two more disguises. {trait} A trait whose own method bound loops back to the trait itself is an illegal recursive trait. {assoc} And an associated type that, once unfolded, refers back to the type that uses it is an illegal recursive associated type. Both would let a proof of false slip in, so both are rejected.` },

  // 6 · Traits
  { id: 'S0601', ch: 6, slide: '9-1', vo: `{g} A generic function that calls a trait method is fine on its own: which method it calls isn't known yet. {impl} Now i32 implements the trait, and its f calls g of i32. {q} Is that accepted? <gap 4> {ans} It's rejected. Once the type is filled in as i32, g calls i32's f, which calls g again: a cycle, reported as mutual recursion.` },
  { id: 'S0602', ch: 6, slide: '10-1', vo: `{crates} Across crates, Creusot can't read a dependency's function bodies. {worst} So it assumes the check passed there, and that a generic function with a trait bound might call every method of that trait. {bounds} And inside an implementation, a method is checked with the bounds the trait declared. An extra where clause on the implementation can't make a self-call look safe.` },

  // 7 · Close
  { id: 'S0701', ch: 7, slide: '11-1', vo: `{card} So: logic functions and ghost code must terminate. {rows} Ordinary code proves "if it returns" by default, and "it returns" with check terminates. A variant is a value that can't shrink forever. And Creusot forbids what it can't measure: mutual recursion, and types and traits that refer to themselves the wrong way. {throws} A proof about a function is only as good as the promise that the function comes back. {title} Every call comes back.` },
];
