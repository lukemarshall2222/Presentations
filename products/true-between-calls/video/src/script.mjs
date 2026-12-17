// True Between Calls: narration, one scene per slide of OUTLINE.md (slide x-y in `slide`).
// Written forms here; src/spoken.mjs gives the voice its spellings. {cue} marks an animation beat;
// <gap N> is a silent countdown (pause and predict).
// Scene ids: S<chapter><nn>.
export const CHAPTERS = ['Cold open', 'Defining', 'In and out', 'Borrows', 'Structure', 'Logic', 'Close'];

export const SCENES = [
  // 0 · Cold open
  { id: 'S0001', ch: 0, slide: '1-1', vo: `{code} Here is a struct with two numbers, a and b. {tiles} Rust's type says any two i32s will do: three and seven, four and nine, minus two and zero. {bar} But suppose the type means something more: a and b always add up to ten. {tries} Nothing in Rust's type can say that. Every other pair is a value Rust allows, and the meaning doesn't.` },
  { id: 'S0002', ch: 0, slide: '1-2', vo: `{title} Creusot can say it, with a type invariant: a rule attached to a type, and kept true for every value that crosses a function boundary. True between calls. {stops} How you define one, where it's checked, and what borrows change.` },

  // 1 · Defining
  { id: 'S0101', ch: 1, slide: '2-1', vo: `{impl} You define one by implementing a single trait, Invariant, with one logic function. {pred} It returns what must always hold. Here: a plus b, as mathematical integers, equals ten. {open} Mark the function open if code outside the module should know what the rule says. Without open, other modules know there is an invariant, but not what it is. {inv} In a spec, you refer to it as the invariant of x. That works for any type, even one with no rule of its own. For an i32, it's simply true.` },

  // 2 · In and out
  { id: 'S0201', ch: 2, slide: '3-1', vo: `{room} Creusot enforces the rule at every function boundary. Picture each function as a room, with an airlock at each end. {enter} Every argument comes in through the first airlock, and there its invariant is assumed: the function may rely on it. {inside} Inside the room, nothing is checked. {exit} Every result leaves through the second airlock, and there its invariant must be proved. {new} A constructor is the one place the rule has to be earned from nothing. NonZeroU32's new needs n above zero, or the value it builds would fail the exit check.` },
  { id: 'S0202', ch: 2, slide: '3-2', vo: `{code} Here is add, on the same type. Its contract only asks that the sum fits in a u32. It says nothing about zero. {q} Can it prove that its result is non-zero? <gap 4> {ans} It can. Both arguments came in through the airlock, so both are assumed to be above zero. Their sum can't overflow, so it's above zero too, and the exit check passes.` },
  { id: 'S0203', ch: 2, slide: '4-1', vo: `{code} Inside the room, the rule is yours to break. This example comes with Creusot's own library. {enter} x arrives valid: three and seven. {break} Set a to five, and the sum is twelve. For a moment x is invalid, and that's allowed. {fix} Set b to five, and the sum is ten again. {leave} By the time x leaves through the exit airlock, the rule holds. An invariant is a promise about what leaves, not about everything in between.` },

  // 3 · Borrows
  { id: 'S0301', ch: 3, slide: '5-1', vo: `{code} Borrows you can write through need more care. Here, r borrows s, and the two fields are swapped through r. {assume} Such a borrow has a current value and a final value, the value it ends with. Creusot checks the invariant once, when the borrow ends, so from the start it may assume the final value will be valid. {swap} In between, the fields pass through seven and seven, which is fourteen. That's fine inside. {ends} When the borrow ends, the check runs: seven and three is ten, and s is valid afterwards. {fixes} This version is corrected: the field is assigned as r dot a, and the value checked at the end is s.` },
  { id: 'S0302', ch: 3, slide: '6-1', vo: `{code} Now a function that hands out a borrow of a field. inner_mut returns a borrow you can write through, pointing straight at a NonZero's number. {q} Can it be proved? <gap 4> {ans} It can't. Whoever holds that borrow can write zero into the field, so the NonZero's final value might not be valid, and this test is expected to fail. {lesson} A type with an invariant shouldn't hand out the fields its rule depends on. Offer methods that keep the rule true instead.` },

  // 4 · Structure
  { id: 'S0401', ch: 4, slide: '7-1', vo: `{tuple} Many types get an invariant without writing one: they inherit their parts'. A pair is valid if both halves are. {vec} A vector is valid if every element is. {mut} A borrow you can write through is valid if both its current and its final values are. {raw} A raw pointer carries nothing: the invariant doesn't follow it. {plain} And a type with no rule, and no parts that have one, gets the trivial invariant: true.` },

  // 5 · Logic
  { id: 'S0501', ch: 5, slide: '8-1', vo: `{two} One kind of function gets no invariants at all: logic functions. {grey} Program code only ever sees valid values, because every value came through an airlock. A logic function can be applied to any value of the type, valid or not. {q} So this logic function on a SumTo10 promises that a plus b is ten. Provable? <gap 4> {ans} It isn't. The same function written as program code is provable, because there the invariant is assumed. {fix} If a logic function needs the rule, it asks for it, with a precondition.` },

  // 6 · Close
  { id: 'S0601', ch: 6, slide: '9-1', vo: `{recap} So: define the rule with one logic function, and mark it open to share it. It's assumed for every argument, and proved for every result. You may break it inside a function, as long as it's restored before anyone looks. Borrows are checked when they end, which is why their final value can be assumed. Types inherit the rules of their parts, and logic functions get none. {line} A type invariant is a promise kept at every door: you can rearrange the room, but tidy it before anyone walks in. {title} True between calls.` },
];
