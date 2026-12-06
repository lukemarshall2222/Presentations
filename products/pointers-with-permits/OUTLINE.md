# Pointers With Permits *(working title)*
### Verifying a raw-pointer linked list with Creusot: ghost permissions, a type invariant, a view, and contracts for push_back, pop_front and push_front

*An outline for a presentation of the Creusot User Guide's tutorial page "Linked list" (`material/Creusot-guide.pdf`, pages 25–29; source `guide/src/tutorial/linked_list.md`). It is part 3 of a three-part tutorial series, but it stands alone. The page is an exercise: it sets tasks and hides each solution in a collapsed block, so the PDF prints only the tasks. The video shows the solutions, taken from the code that Creusot actually checks: `examples/linked_list.rs` in the Creusot repository (commit 4e12205), and `src/solutions/ex2_linked_list.rs` in the starter repository creusot-rs/tutorial (commit 92351b1). Where the page and that code disagree, the video follows the code.*

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover, in the simplified Polylog style.
- **Standalone.** The video never says "the guide", "the tutorial", "the exercise", "the solution", "the page", or names any section. It explains how to verify the list.
- **Reviewed, not run.** Nothing was installed, built or proved. The code on screen is copied from the checked example and the starter repository. No prover output is shown.
- **Mono rules carry over:** ⇒ for implication, never ⟹; write 1/2, never ½.
- **Voice:** Clyde on eleven_v4, with no audio tags. "Creusot" is voiced as "Creu-zoh" and `snoc` as "snock".

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 17 min, ≈ 28 frames, in 10 sections. |
| **Assumed audience** | A Rust programmer who knows `unsafe`, raw pointers and `Box`, and has seen a contract (`requires`/`ensures`) once. Neither separation logic nor any other logic is assumed. |
| **Thesis** | Creusot can check `unsafe` pointer code. You make each pointer's *permission* explicit as a ghost value that can't be copied, keep the permissions in the list next to the pointers, and tie the two together with a type invariant. Each dereference then has to show a matching permission, so it is proved safe. The view (a sequence of values) turns the list into a plain queue spec. |
| **One-line answer** | Give every raw pointer a ghost `Perm`, keep the `Perm`s in a ghost `Seq`, state the invariant that chains them, and swap `Box::into_raw`, `&mut *p` and `Box::from_raw` for `Perm::from_box`, `Perm::as_mut` and `Perm::to_box`. |

---

## 1. Cold open: who checks the unsafe block? *[page intro]*

**What the source covers:** this tutorial verifies a data structure that manipulates raw pointers. It uses `unsafe` blocks to dereference them, and we can prove that these operations are in fact safe.

**How it plays in the video:**
- **The hook:** a line of Rust, `let link_last = unsafe { &mut *(self.last as *mut Link<T>) };`, with the `unsafe` lit in rose. The borrow checker's usual guarantees stop at the `unsafe` keyword, so the programmer promises by hand that the pointer is valid and unaliased.
- Then a dereference is shown with a permission token beside it, and the cross becomes a tick.
- **Title:** "Pointers With Permits", with the subtitle "Verifying unsafe code with Creusot". A road map of four stops: permissions → invariant → view → three methods.

## 2. Contracts, in thirty seconds *[context; Quick start, Basic concepts]*

- `requires` is what a caller promises and `ensures` is what the function promises back. `@` is the view, the logical model of a value. `result` is the value returned.
- **New for `&mut`:** `*self` is the value when the call starts and `^self` is its value when the borrow ends.
- **Check:** this is standard Creusot notation, and both `*self` and `^self` appear in the example's contracts.

## 3. The list *[page: `Link`, `List`, the three methods]*

**What the source covers:**
- `Link<T>` holds a `value` and a `next: *const Link<T>`, which may be null.
- `List<T>` holds `first` and `last`.
- `push_back` and `pop_front` give a constant-time queue, and `push_front` is constant-time too.
- Reaching both ends is hard in safe Rust, so the list uses raw pointers.

**Check:**
- The page lists `pop_front(&mut self) -> T`. The code returns **`Option<T>`**, with `None` for an empty list. The video shows `Option<T>`.
- In the starter code, every method is marked **`#[trusted]`**, meaning "take on faith, don't verify", with comments such as "TODO: Remove this". Verifying a method starts by deleting that marker. The page does not say so; the video does, in one line.
- The starter's dereference is `&mut *(self.last as *mut Link<T>)`. The page writes `*(self.last as *mut Link<T>)` without the `&mut`; the video shows the starter's form.

**How it plays:** boxes and arrows: `first` → link → link → link ← `last`, with the last link's `next` drawn as a null mark. Then the four methods' starter bodies are shown, each with its pointer operation highlighted: `Box::into_raw`, `&mut *ptr` and `Box::from_raw`.

## 4. Ghost permissions *[page Step 1]*

**What the source covers:**
- A permission is a token that tracks the data behind a pointer.
- It cannot be duplicated, so Rust's ownership rules handle aliasing.
- It is ghost: it has no run-time cost and exists only for verification.
- It plays the role of a points-to assertion in separation logic.
- The type is `Perm<*const T>`. The list adds `seq: Ghost<Seq<Perm<*const Link<T>>>>`, and `new` creates it with `Seq::new()`.

**Check:**
- `Perm` is opaque and implements neither `Clone` nor `Copy` (`creusot-std/src/ghost/perm.rs`).
- `ward()` returns a *reference* to the pointer (`&'a C`), so contracts write `*perm.ward()`. `val()` returns the value pointed to.
- `Perm<*const T>`'s own invariant says the ward is not null.
- `Seq::new()` returns `Ghost<Seq<T>>`, conjured, with `*result == Seq::empty()`.
- The example also marks `new` with `#[check(ghost)]` and the other methods with `#[check(terminates)]`. The video omits these: the starter's solutions don't use them.

**How it plays:** a permission drawn as a ticket stapled to a pointer: the front says ward = the pointer, the back says val = the `Link`. A cross is shown over a photocopier ("can't be copied"). The struct gains a ghost field, drawn dashed to mean "erased when compiled". `new` gets `seq: Seq::new()`.

## 5. The type invariant *[page Step 2]*

**What the source covers:**
- `impl Invariant for List<T>` with `fn invariant(self) -> bool`.
- Creusot assumes the invariant of parameters as preconditions and asserts the invariant of results as postconditions.
- For `&mut` arguments, it assumes the invariant of the initial value and asserts it of the final value.
- The invariant: either the sequence is empty and both pointers are null; or it is non-empty, `first` is the ward of `seq[0]`, `last` is the ward of the last element, each link's `next` is the ward of the next permission, and the last link's `next` is null.

**Check:** copied verbatim from `examples/linked_list.rs`: `#[logic(inline)]`, `pearlite!`, `is_null_logic()`, `forall<i>`.

**How it plays:** the code in two halves, each matched against the box diagram: the empty case (two null marks), then the four clauses lit one by one on the chain. A timeline shows the invariant **assumed** at entry, broken inside the body if need be, and **checked** at exit.

## 6. The view *[page Steps 3–4]*

**What the source covers:**
- `impl View for List<T>` with `ViewTy = Seq<T>`: `(*self.seq).map(|ptr_perm| ptr_perm.val().value)`.
- It hides the memory layout.
- The contract of `new` is `result@ == Seq::empty()`.

**How it plays:** the chain of permissions collapses into a row of values `[a, b, c]`. The pointers fade, leaving the list a plain sequence.

## 7. `push_back` *[page Step 5]*

**What the source covers:**
- Contract: "use `Seq::push_back`".
- The body changes three things:
  1. `Box::into_raw` becomes `Perm::from_box`, which also returns the permission.
  2. The dereference becomes `Perm::as_mut`, which needs the last link's permission, taken in a `ghost!` block.
  3. The new permission is pushed onto `seq` in a `ghost!` block.
- The page names the ghost functions `Seq::len_ghost`, `Seq::get_mut_ghost`, `Seq::push_back_ghost` and `Ghost::into_inner`.

**Check:**
- **The contract is `(^self)@ == (*self)@.snoc(value)`, not `.push_back(value)`.** In creusot-std at 4e12205, `Seq::push_back` is a *ghost program function* (`#[check(ghost)]`, taking `&mut self`) and can't be used inside a contract. The logic function for appending is `snoc`, and both the checked example and the starter's solution use it.
- **There are no `_ghost` methods.** The ghost methods are plain `len()`, `get_mut()`, `push_back()`, `pop_front()` and `push_front()`, all `#[check(ghost)]`. Both pieces of real code write `self.seq.len() - 1int`, `self.seq.get_mut(off).unwrap()` and `self.seq.push_back(link_own.into_inner())`.
- The specs, from `creusot-std/src/std/ptr.rs`:
  - `Perm::from_box` returns `(*mut T, Ghost<Perm<*const T>>)` and ensures the ward is the pointer and the value is the box's contents. It erases to `Box::into_raw`.
  - `as_mut` requires `ptr == *own.ward()`. Through the permission, the final value behind the pointer becomes the value written.

**How it plays:**
- The contract frame shows the sequence grow at the back.
- The three edits appear one by one as a before/after diff.
- **The pause beat** comes next.
- A "why it proves" frame shows the invariant re-established: the old last's `next` = the new ward, the new last's `next` = null, and the view gains `value` at the end.

## 8. `pop_front` *[page Step 6]*

**What the source covers:**
- Contract with `match result`: `None` means the list was and stays empty. `Some(x)` means it was non-empty, `x` was the head, and the rest remains (page: "use `Seq::pop_front`").
- Body: pop the first permission from `seq`, then `Box::from_raw` becomes `Perm::to_box`.

**Check:**
- **The contract ends `(^self)@ == (*self)@.tail()`**, not `.pop_front()`. `Seq::pop_front` is ghost-only, like `push_back`.
- The ghost call is `self.seq.pop_front().unwrap()`, not `pop_front_ghost`.
- `to_box` requires `ptr == *own.ward()`, and it consumes the permission.

**How it plays:** the head link detaches. Its permission is handed to `to_box`, the box is unpacked, and the memory is freed.

## 9. `push_front` *[page Step 7: "follow the same recipe"]*

**What the source covers:** only "follow the same recipe".

**Check:** the solution is
- `#[ensures((^self)@ == (*self)@.cons(value))]`;
- `Perm::new(Link { value, next: self.first })`, which is `from_box(Box::new(..))` in creusot-std;
- `ghost! { self.seq.push_front(link_own.into_inner()) }`.

It dereferences no existing pointer, so it needs no existing permission.

**How it plays:** the recipe applied: the contract with `cons`, then the body in three lines.

## 10. What was proved *[page Conclusion]*

**What the source covers:** the result is a verified linked list. Creusot formally verifies that the unsafe primitives' safety conditions hold.

**How it plays:**
- Every `unsafe` in the code gets a tick.
- The ghost field and `ghost!` blocks fade, to show they are erased at compile time and cost nothing at run time.
- The recipe card, then the title.

---

## Pause beats

1. **(§7) Which permission does `as_mut` need, and how does the prover know it's the right one?** Answer: the last one, at index `len - 1`. The invariant says `self.last == *seq[len - 1].ward()`, which is exactly `as_mut`'s precondition.
2. **(§8) After popping, why set `last` to null when `first` becomes null?** Answer: the list is now empty. The invariant's empty case needs *both* pointers null, and `last` would otherwise still point at the freed link.
3. **(§9) `push_front` touches `self.first`. Why does it need no permission from `seq`?** Answer: it only *copies* the pointer into the new link's `next` and never dereferences it. Only reading or writing through a pointer needs a permission.

## Corrections to the source (summary)

1. Contracts use the logic functions `snoc` (append), `tail` (drop the head) and `cons` (prepend). `Seq::push_back` and `Seq::pop_front` are ghost program functions, not usable in contracts. The page's tips say "use `Seq::push_back`" and "use `Seq::pop_front`".
2. The ghost `Seq` methods have no `_ghost` suffix: they are `len`, `get_mut`, `push_back`, `pop_front` and `push_front`. The page names `len_ghost`, `get_mut_ghost`, `push_back_ghost` and `pop_front_ghost`, none of which exist at 4e12205.
3. `pop_front` returns `Option<T>`, not `T` as in the page's list of methods.
4. The starter's dereference is `&mut *(self.last as *mut Link<T>)`. The page drops the `&mut`.
5. The starter marks every method `#[trusted]`, and verifying it means removing that marker. The page doesn't say so.
6. `push_front`, which the page leaves to the reader, is filled in from the solution: `Perm::new`, `cons` and the ghost `push_front`.
7. `ward()` returns a reference, which is why contracts write `*perm.ward()`. The page calls it "the pointer".

## Open decisions

- **Title.** Alternatives: *Unsafe, Verified*; *A List of Permits*.
- **Whether to show `#[check(terminates)]` / `#[check(ghost)]`** from the checked example. They are left out because the starter's solution has none.
- **Whether to say "separation logic"** in one line, as the page does, or leave it out for this audience. One line is kept, as an aside.
