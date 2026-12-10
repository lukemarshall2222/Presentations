# Seen From Outside *(working title)*
### Views as models of types in Creusot: the `View` trait and `@`, writing a view for your own type, the views the standard library provides, deep models, and the sizedness workaround

*An outline for a presentation of the "Views as models of types" section of the Creusot User Guide (`guide/src/view.md`, 169 words). The text and all code were read from the Creusot repository at commit 4e12205 (2026-12-04), a read-only clone. Nothing was installed, built or proved. The page is one example and a TODO list ("View for base types", "explain DeepModel", "talk about sizedness issues and give a workaround (&'static)"), so most of this video is filled in from the code:*
- *the traits, `creusot-std/src/model.rs` (`View`, `DeepModel` and the `DeepModel` derive's documentation);*
- *the `@` encoding, `creusot-std-proc/src/creusot/pretyping.rs` and `creusot-std/src/stubs.rs` (`ViewStub`);*
- *the standard library's views in `creusot-std/src/std/` (`num.rs`, `char.rs`, `vec.rs`, `slice.rs`, `array.rs`, `string.rs`, `boxed.rs`, `collections/`);*
- *the specs that use deep models: `PartialEq::eq` in `std/cmp.rs`, `binary_search` in `std/slice.rs`, and `Vec::push` in `std/vec.rs`;*
- *the tests `tests/should_succeed/specification/model.rs`, `mapping_test.rs` and `traits/18_trait_laws.rs`.*

The format is the newer one: a Remotion video with an ElevenLabs voiceover (Clyde, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation is under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the documentation", "this section" or "TODO". It assumes a viewer who has written a first Creusot contract and has seen `@` used on a vector, and recaps logic functions in one line.
- **Reviewed, not run.** Code on screen is real: the page's example (corrected), `creusot-std`, or the test suite. The `Stack` example is invented for the video and labelled *for example*.
- **Voicing:** Creusot "Creu-zoh"; `Seq` "seek"; `FMap` "F-map"; `FSet` "F-set"; `x@` "the view of x"; `^x` "the final value of x"; `ViewTy` "view type"; `DeepModelTy` "deep model type".
- **Mono rules carry over:** ⇒ never ⟹ in prose; in code, implication is `==>`. 1/2 never ½.


**Animation (added 2026-12-10).** Each section is one to three slides, 16 in all. Each slide's animation sits directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each showing what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided:**
  - cross-sections, moulds and rubbings;
  - lenses, projectors and photocopiers;
  - tins and crates;
  - plus everything in the three neighbouring Creusot videos: the face-down card, fingerprints, the stand-in ledger, the pearl strand, bunting, bellows, the beanstalk and the kaleidoscope.
- **Recurring element** (deliberate): **the shadow screen.**
  - The video is a shadow-puppet theatre. A value sits behind a paper screen, and when a lamp is lit behind it (`@`), its shadow on the screen is its view.
  - Clients sit in front and only ever see the screen.
  - The screen appears in 1-1, the lamp in 2-1, and the outro returns to it.
  - The countdown ring is used for the three pause beats, with the series' role colours: Rust in syntax colours, logic in lilac, wrong in rose, proved in green.
- **Heavy effects,** each used once and for one meaning, chosen from the least-used end of the ledger (five uses each), avoiding the five the guide marks as overused. None is shared with *Pure and Total*.
  - `shadowsHighlights` (1-1): the shadow's contrast, which is all a client sees;
  - `linearGradient` (2-1): the lamp's beam;
  - `outline` (3-2): the stack seen from outside, edges only;
  - `venetianBlinds` (4-1): each type turning into its view;
  - `paper` (6-1): a view declared on paper, not computed;
  - `lines` (7-1): stained glass's leading, the shallow view.
- Code invented for the video carries *for example*; test-suite and `creusot-std` code carries its file name in small type.

**Storyboard (2026-12-10).** Built as a Remotion project in `seen-from-outside/video`, set up from *The Last Value Written* with its own pieces replaced.
- **Where things are:**
  - the narration is in `src/script.mjs`, one scene per slide, 16 scenes (S0001–S0701);
  - the voice's forms are in `src/spoken.mjs`: Creusot "Creu-zoh", `Seq` "seek", `VecDeque` "vec-deck", `snoc` "snock", the integer types; `tools/meta.mjs` maps them back for captions;
  - this video's own pieces are in `src/motifs.tsx`: the shadow theatre (screen, shade, lamp, backstage, callers) and all the code on screen.
- **Size:** eight chapters (Cold open, The trait, Your own view, Free views, Anything goes, Deep models, Sizedness, Close), 75 stills, 8:32 estimated from the script with no audio yet. That's shorter than the ≈ 11 min target; the narration covers every beat.
- The stills and narration are in `storyboard/index.html`.

Where the storyboard differs from the animation text below:
- **1-1:** the shadow starts washed out under a pale veil, and `shadowsHighlights` deepens it on "can't see items". The backstage dims to 15 %. The lamp sits backstage beside the three items.
- **1-2:** the four stops are small paper cards, each holding a shadow shape, since bare shadow shapes vanish on the dark ground.
- **2-1:** the beam is the `linearGradient` generator clipped to a cone and blended in screen mode at 42 %. It aims at the middle of the screen so it doesn't cross the code. The `Vec<u32>` tiles and the lamp sit under the trait.
- **3-1:** the corrected constructor line is highlighted in the code. Beside the screen, `MyPair(a, b)` is struck through in rose ("tuple syntax, for a struct with named fields") above the green `MyPair { fst: a, snd: b }`.
- **3-2:**
  - `outline` fills the shape's silhouette rather than tracing its edges. From outside, the stack is a flat outline-coloured silhouette with no fields, captioned *its outline, no fields*.
  - The contracts are three cards pinned beside a vertical wall: the `view` signature, `new` and `push`.
  - The screen shows two squares, and `push` adds a third, `5`.
- **3-3:** the `new` card lights with `Seq::empty()` on the screen; then the `push` card lights, one `5` square appears, and *proved* ticks.
- **4-1, 4-2:**
  - The blinds are horizontal, eight slats per card.
  - A left column keeps the Rust type in plain text, so each row reads *type → view*.
  - `HashMap` and `HashSet` turn together on one cue.
  - The *already logical* tray is a dashed strip under the chart.
- **5-1:**
  - A spot of light travels along the rope from `v` to the vector before the lamp lights. The lamp sits to the right of the vector.
  - The second screen's end state `[3, 1, 4, 7]` is invented for the picture.
  - `Vec::push`'s contract line is highlighted in a panel under the screens rather than lighting across them.
- **6-1:** the step graph is drawn in pencil, with the paper's crumples and folds turned down so the labels stay legible. After `incr`, the extension to `i = 3` is drawn in red, and the `a` chip changes `3 → 4`.
- **7-1:**
  - The `lines` generator, masked to the arch, is blended in multiply mode so its gaps don't whiten the glass.
  - The panes are plain grey before the light comes through.
  - The three panes' contents (`[3, 1]`, `[4, 1, 5]`, `[9]`) are invented for the picture.
- **7-2:** whole lines are highlighted, `eq`'s `ensures` and then `binary_search`'s `requires` and first `ensures`, rather than each `deep_model()` in turn.
- **8-1:**
  - The forme is a row of type slugs. The `u32` slug lifts out and `Int` drops in before the platen comes down.
  - The print gets a second-colour line, *+ OrdLogic, PartialOrdLogic: sortable*, instead of a stamp, since stamps are an earlier video's device.
  - The real `Point` example sits under the press.
- **8-2:** the print shows both fields at once, `name` then `points`. A caption gives the hidden type's name, `<Score as DeepModel>::DeepModelTy`.
- **9-1:**
  - The door is a gap in a wall, labelled *door: known-size return type*.
  - The `&'static T` tag stays above the rope; the merged shape is a small balloon with a teal ring, labelled `T`.
- **10-1:** the stack's shadow returns, and the title is written on the paper as a shadow as the lamp dims.
- **Narration:** pause answers start with a full clause ("It can.", "Int:") rather than a bare yes or no.

**Video (2026-12-10).** `out/seen-from-outside.mp4`, 7:54, 1920×1080, eight chapters. It was voiced by Clyde on eleven_v4: about 6,300 characters, plus about 400 to redo S0302, where `VecDeque` came out as "vec idk"; it is now voiced "vec deck".
- **Speech-to-text check:** otherwise only spelling differences.
- **Full-size frame check:** every cue and scene end at the voiced timing. One fix: the code highlighter dropped the `#` of an attribute whose `]` falls on a later line (`#[ensures(` in S0401 and S0502). The tokenizer now accepts an unclosed attribute.
- **Player and viewer:** it plays from `deck/` and is in the viewer's Creusot category as *Views*.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 11 min, 16 slides, in 10 sections. |
| **Assumed audience** | A Rust programmer who has proved a first function with Creusot. |
| **Thesis** | A specification shouldn't talk about how a type is built, only about what it represents. A view is that representation: a mathematical value, written `x@`. The standard library gives every common type one (an integer is an `Int`, a vector is a sequence, a hash map is a finite map), and you give your own types one by implementing `View`. Equality, ordering and hashing need a second, deeper model, `DeepModel`, which looks inside the elements too. |
| **One-line answer** | `x@` = what `x` means, not how it's stored; `deep_model()` = the same, all the way down. |

**Pause beats (3):**
- §3: outside its module, can a client prove a new `Stack`'s length is 1 after one `push`?
- §5: `v: &mut Vec<u32>`. What is `v@`, and how do you write the vector at the end of the borrow?
- §8: `#[derive(DeepModel)]` on `struct Score { name: String, points: u32 }`. What type is `points` in the deep model?

---

## Where the page and the code differ

1. **The page's example doesn't compile.**
   - `MyPair` is declared with named fields, `{ fst: T, snd: U }`, but built with `MyPair(a, b)`, which is tuple-struct syntax.
   - The test it resembles (`specification/model.rs`) uses a tuple struct, `pub struct Pair<T, U>(T, U)`.
   - The video writes `MyPair { fst: a, snd: b }`.
2. **The three TODOs are filled from the code:**
   - the standard library's views;
   - `DeepModel`;
   - sizedness, with the `&'static` workaround as used in `traits/18_trait_laws.rs`.
3. **`@` and references.** There is no `View` for `&T` or `&mut T`. `x@` is encoded as a method call, `(x).__creusot_view_stub()` (`pretyping.rs`), so Rust's automatic dereferencing finds the pointee's view.
   - `v@` on a `&[T]` or a `&mut Vec<T>` is the view of the current value.
   - The final value's view is `(^v)@`.
4. **`View` lives in `creusot_std::model`.** It comes with the prelude; the page writes `creusot_std::View`.

**Additions from the code** (not on the page):
- **No derive for `View`:** you write it by hand. `DeepModel` does have a derive, with `#[DeepModelTy(derive(OrdLogic, PartialOrdLogic))]`.
- **A view can be any mathematical object,** a function for instance, specified rather than computed (`mapping_test.rs`).
- **Specs built on deep models:**
  - `PartialEq::eq` is specified as equality of deep models;
  - `binary_search` requires the slice's deep model to be sorted.

---

## 1. Cold open: what does a stack look like? *[context; example for the video]*

**From the source:** none.

**What the video says:**
- `pub struct Stack<T> { items: Vec<T> }` with a private field, labelled *for example*, and a `push` method.
- "How do you write `push`'s contract? Callers can't see `items`, and they shouldn't have to: whether it's a vector, a linked list or an array is your business."
- "What a caller needs is what the stack *means*: a sequence of elements."
- Title: *Seen From Outside*, subtitle *Views as models of types*. Four stops: the trait · your own view · the standard views · deeper.

*Animation, slide 1-1 · behind the screen.*
- `pub struct Stack<T> { items: Vec<T> }` (*for example*) sits backstage, with three boxes in a row behind it.
- A paper screen rolls down in front. A lamp behind it throws the stack's shadow onto the paper: three neat squares in a row.
- On "callers can't see `items`", the backstage dims away and only the shadow remains. Its contrast deepens until it is crisp black on cream (`shadowsHighlights`).
- Caption: *what callers see*.

*Animation, slide 1-2 · title.*
- The title sets on the paper screen as if it were itself a shadow.
- The four stops appear beneath as four small shadow shapes.

**Terms introduced:** model, view.

---

## 2. The `View` trait and `@` *[the page, first half]*

**From the source:**
- It's convenient to map a Rust type to its logical model, which specifications then use.
- `View` provides a `view` method mapping the type to its associated type `ViewTy`.
- `@` is "syntactic sugar for `.view()`".

**From the code:**
- `model.rs`: `pub trait View { type ViewTy; #[logic] fn view(self) -> Self::ViewTy; }`. A missing implementation reports "Cannot take the view of `{Self}`".
- Doc comment: the view is "typically 'shallow', and does not involve the model of other types contained by the datastructure".

**What the video says:**
- The trait in three lines. `view` is a logic function, so it runs only in proofs.
- `x@` means `x.view()`.
- **Shallow:** a `Vec<T>`'s view is a `Seq<T>` whose elements are still the `T`s themselves.

*Animation, slide 2-1 · the lamp.*
- The `View` trait's three lines type in on the left.
- On "`x@` means `x.view()`", a lamp labelled `@` switches on behind a `Vec<u32>` holding `[3, 1, 4]`. A soft gradient beam (`linearGradient`) carries the shape forward, and the screen shows `Seq [3, 1, 4]`.
- On "shallow", the three elements' shadows keep their own outlines: each still the `u32` itself, not a deeper shape.

**Terms introduced:** `View`, `ViewTy`, shallow.

---

## 3. A view for your own type *[the page's example; and the cold open's answer]*

**From the source:** `MyPair<T, U>` with fields `fst`, `snd` and `impl View … { type ViewTy = (T, U); #[logic(open)] fn view(self) -> Self::ViewTy { (self.fst, self.snd) } }`, then `#[ensures(result@ == (a, b))] fn my_pair(a: T, b: U) -> MyPair<T, U>`.

**From the code:** `Vec::push` is specified as `#[ensures((^self)@ == self@.snoc(v))]`.

**What the video says:**
- **`MyPair`:** its view is the plain pair `(T, U)`. The constructor is corrected to `MyPair { fst: a, snd: b }`, and the slide says so in one line.
- **Back to `Stack`** (*for example*):
  - `impl<T> View for Stack<T> { type ViewTy = Seq<T>; #[logic] fn view(self) -> Seq<T> { self.items@ } }`;
  - `#[ensures((^self)@ == self@.snoc(x))] pub fn push(&mut self, x: T)`;
  - `#[ensures(result@ == Seq::empty())] pub fn new() -> Self`.
- The view's body stays inside the module, which can see `items`. Callers see only what the contracts say about `@`.
- **Pause beat 1:** "Outside the module, after `let mut s = Stack::new(); s.push(5);`, can a client prove `s@.len() == 1`?"
  - *Answer:* yes. `new` says the view is empty, and `push` says it gains one element. No field is needed.

*Animation, slide 3-1 · `MyPair`.*
- `MyPair { fst, snd }` backstage, with its `impl View` beside it. The shadow on the screen is a plain pair, `(a, b)`.
- The page's constructor `MyPair(a, b)` appears struck through in rose, and the corrected `MyPair { fst: a, snd: b }` writes in beneath.

*Animation, slide 3-2 · `Stack`, from outside.*
- The module is drawn as a wall with the stack behind it. Three contracts are pinned to the front of the wall: `view`, `new` and `push`.
- From the client's side, the stack itself is seen only as its edges (`outline`). Its fields are gone, and only the shadow on the screen is filled in.
- `push(5)` is called. The screen's shadow gains one square at the end, matching `(^self)@ == self@.snoc(x)` as that contract lights.

*Animation, slide 3-3 · pause.*
- `let mut s = Stack::new(); s.push(5);` and the question `s@.len() == 1?`. The countdown ring runs, and nothing moves.
- On the answer, the `new` contract lights (empty screen), then the `push` contract (one square), and the question turns green. The wall never opens.

**Terms introduced:** `snoc` (in words: "with one element added at the end").

---

## 4. Views you get for free *[the page's TODO "View for base types", filled from `creusot-std`]*

**From the code:**

| type | view |
|---|---|
| `u8` … `u128`, `i8` … `i128`, `usize`, `isize` | `Int` |
| `char` | `Int` (the code point) |
| `NonZero<T>` | the view of `T` |
| `Vec<T>`, `[T]`, `[T; N]`, `VecDeque<T>` | `Seq<T>` |
| `String`, `str` | `Seq<char>` |
| `Box<T>` | the view of `T` |
| `HashMap<K, V>` | `FMap<K::DeepModelTy, V>` |
| `HashSet<T>` | `FSet<T::DeepModelTy>` |

- `bool`, `Option` and tuples have no view, because they are already logical values.

**What the video says:**
- The table, built row by row.
- **Integers become `Int`,** which is why `x@ + 1` never overflows.
- **Containers become sequences,** maps and sets: the shapes contracts reason about.
- **Hash maps are keyed by the keys' deep model,** a forward pointer to §6.

*Animation, slide 4-1 · numbers and text.*
- A chart builds row by row. Each row starts as a Rust type card and turns into its view card through closing and opening slats (`venetianBlinds`):
  - `u32`, `i64`, `usize` → `Int`;
  - `char` → `Int`;
  - `NonZero<T>` → the view of `T`;
  - `String`, `str` → `Seq<char>`.

*Animation, slide 4-2 · containers.*
- The chart continues with the same slat turn:
  - `Vec<T>`, `[T]`, `[T; N]`, `VecDeque<T>` → `Seq<T>`;
  - `Box<T>` → the view of `T`;
  - `HashMap<K, V>` → `FMap<K::DeepModelTy, V>`;
  - `HashSet<T>` → `FSet<T::DeepModelTy>`.
- The two `DeepModelTy`s underline in amber: *more on these soon*.
- `bool`, `Option` and tuples sit in a side tray marked *already logical*.

**Terms introduced:** `FMap`, `FSet` (finite map, finite set).

---

## 5. Views through references *[filled in from the code]*

**From the code:**
- No `View` for `&T` or `&mut T`.
- `x@` becomes the method call `(x).__creusot_view_stub()`, so Rust's automatic dereferencing reaches the pointee.

**What the video says:**
- `v@` works on a `&[T]`, a `&Vec<T>` or a `&mut Vec<T>`, just as a method call would.
- On a mutable borrow, `v@` is the view of the current value, and `(^v)@` is the view of the final value, the vector as the borrow hands it back.
- **Pause beat 2:** "`v: &mut Vec<u32>`. What is `v@`, and how do you write the vector at the end of the borrow?"
  - *Answer:* `v@` is the current contents as a `Seq<u32>`, and `(^v)@` is the contents at the end. `Vec::push`'s own contract uses both: `(^self)@ == self@.snoc(v)`.

*Animation, slide 5-1 · the lamp looks through.*
- `v: &mut Vec<u32>` drawn as a short rope from `v` to the vector behind the screen.
- On "just as a method call would", the `@` lamp follows the rope to the vector and lights it. The shadow is the vector's, not the rope's.
- **Pause beat 2:** the question appears. The countdown ring runs, and nothing moves.
- On the answer:
  - `v@` labels the current shadow;
  - a second, fainter screen to the right, labelled *when the borrow ends*, shows `(^v)@`;
  - `Vec::push`'s contract, `(^self)@ == self@.snoc(v)`, lights across both screens.

**Terms introduced:** none new.

---

## 6. A view can be anything *[filled in from the tests]*

**From the code:** `mapping_test.rs`.
```rust
struct T { pub a: i32 }
impl View for T {
    type ViewTy = Mapping<Int, Int>;
    #[trusted]
    #[logic(opaque)]
    #[ensures(forall<i> result[i] == (if 0 <= i && i < self.a@ { 1 } else { 0 }))]
    fn view(self) -> Self::ViewTy { dead }
}
```
`incr` is then specified as `(^t)@ == t@.set((*t).a@, 1)`.

**What the video says:**
- A view doesn't have to look like the fields. Here a single `i32` is viewed as a whole function, from integers to 0 or 1.
- This view is opaque and trusted: it's *declared* by its `ensures`, not computed. That's a promise, and a trusted promise has to be right.
- What matters is choosing the model that makes the contracts simple.

*Animation, slide 6-1 · a view on paper.*
- `struct T { pub a: i32 }` backstage, with `a = 3`.
- On "a whole function", the screen becomes a sheet of drawing paper (`paper`). On it a pencil draws a step graph: `1` for `i` in `0..3`, `0` everywhere else.
- A small *trusted* ribbon is pinned to the sheet's corner: *declared by its `ensures`, not computed*.
- `incr` runs; the pencil extends the step to `i = 3`, matching `t@.set(3, 1)`. *(mapping_test.rs)*

**Terms introduced:** `Mapping` (a logical function).

---

## 7. Deep models *[the page's TODO "explain DeepModel"]*

**From the code:**
- `model.rs`: "The deep model corresponds to the model used for specifying operations such as equality, hash function or ordering, which are computed deeply in a data structure."
- `DeepModel for Vec<T>`: `Seq<T::DeepModelTy>`.
- `PartialEq::eq`: `#[ensures(result == (self.deep_model() == rhs.deep_model()))]` (`std/cmp.rs`).
- `binary_search` requires `self.deep_model().sorted()` and compares `deep_model()`s (`std/slice.rs`).

**What the video says:**
- Two models side by side for `Vec<u32>`: the view is `Seq<u32>`, the deep model is `Seq<Int>`.
- For `Vec<Vec<u32>>`: the view is `Seq<Vec<u32>>`, the deep model is `Seq<Seq<Int>>`.
- **Why a second model:** `==`, `<` and hashing compare contents all the way down, so their specs need a model that goes all the way down. `PartialEq::eq` is specified as equality of deep models.

*Animation, slide 7-1 · stained glass.*
- The screen is replaced by a stained-glass window.
- For `Vec<Vec<u32>>`:
  - the **view** shows only the leading, the dark lines between the panes (`lines`): a `Seq` of panes, each still a `Vec<u32>`;
  - on "the deep model", light comes through, and each pane shows its own colours: the inner numbers as `Int`s, so `Seq<Seq<Int>>`.
- Two labels: *view: shallow* and *deep model: all the way down*.

*Animation, slide 7-2 · who uses the deep model.*
- `PartialEq::eq`'s real contract, `#[ensures(result == (self.deep_model() == rhs.deep_model()))]` *(std/cmp.rs)*, and `binary_search`'s `#[requires(self.deep_model().sorted())]` *(std/slice.rs)*.
- Each `deep_model()` lights in turn, like a pane catching the light.

**Terms introduced:** `DeepModel`, `DeepModelTy`.

---

## 8. Deriving a deep model *[filled in from `model.rs`'s documentation]*

**From the code:**
- `#[derive(DeepModel)]` generates a struct or enum with each field replaced by its deep model. "`pub struct Foo { bar: u32 }` will become `pub struct FooDeepModel { bar: Int }`", hidden by hygiene, so you name it `<Foo as DeepModel>::DeepModelTy`.
- `#[DeepModelTy(derive(OrdLogic, PartialOrdLogic))]` gives the generated type logical comparisons. The documentation's example is `#[derive(Copy, Clone, Eq, PartialEq, Ord, PartialOrd, DeepModel)] #[DeepModelTy(derive(OrdLogic, PartialOrdLogic))] pub struct Point { pub x: i32, pub y: i32 }`.
- The generated `deep_model` is opened only as far as the type's most private field.

**What the video says:**
- One derive gives a type its deep model, field by field.
- Add the logical orderings, and the type can be sorted and searched with full specs.
- **Pause beat 3:** "`#[derive(DeepModel)]` on `struct Score { name: String, points: u32 }` (*for example*). What type is `points` in the deep model?"
  - *Answer:* `Int`, the deep model of a `u32`. And `name` becomes a `Seq<char>`.

*Animation, slide 8-1 · the letterpress.*
- `#[derive(DeepModel)] pub struct Foo { bar: u32 }` set in metal type on a letterpress bed.
- The press comes down. The printed sheet that slides out reads `FooDeepModel { bar: Int }`: the slug `u32` has been swapped for `Int` in the forme.
- `#[DeepModelTy(derive(OrdLogic, PartialOrdLogic))]` on the real `Point` example is inked in a second colour, and *sortable* stamps onto the print.

*Animation, slide 8-2 · pause.*
- `struct Score { name: String, points: u32 }` (*for example*) set on the bed. The countdown ring runs, and nothing moves.
- On the answer, the press comes down. The print reads `points: Int`, then `name: Seq<char>`.

**Terms introduced:** `OrdLogic`, `PartialOrdLogic` (logical orderings).

---

## 9. The sizedness snag *[the page's TODO "sizedness issues … (&'static)"]*

**From the code:**
- `traits/18_trait_laws.rs`: `// Hack: return type must be sized for a.op(b) == b.op(a) to typecheck`, then `#[logic] fn op(self, _: Self) -> &'static Self;`.
- References are invisible in logic: `&T` is represented as `T` (`translate_ty` in `backend/ty.rs`).

**What the video says:**
- Rust requires a function's return type, and an associated type like `ViewTy`, to have a known size. A logic function on an unsized type like `[T]` or `str`, or on a generic `Self: ?Sized`, can't simply return one.
- The workaround: return `&'static T`. In Rust it's a sized reference; in logic a shared reference *is* its value, so nothing changes in the proof.
- The real test line on screen.

*Animation, slide 9-1 · the balloon and the tether.*
- A door labelled *return type: size known* in a wall.
- A hot-air balloon labelled `[T]` (or `str`) inflates to no fixed size and won't fit through the door.
- On "return `&'static T`", a tether rope labelled `&'static T` threads through the door easily; the balloon stays outside, tied to it.
- On "in logic a shared reference *is* its value", the rope and the balloon merge into one shape on the logic side.
- `18_trait_laws.rs`'s real comment line sits beneath in small type.

**Terms introduced:** unsized type (in words: "a type whose size isn't known until runtime").

---

## 10. Outro *[recap]*

**What the video says:**
- A two-column card:
  - **view (`@`):** what a value means, shallow; for specs;
  - **deep model:** the same, all the way down; for `==`, ordering and hashing.
- "Specify a type by what it represents. The view is that representation. Callers reason about it without ever seeing your fields."
- Title card.

*Animation, slide 10-1 · the screen, last time.*
- The shadow screen returns with the `Stack` shadow from 3-2.
- Two columns write in beside it: *view (`@`): shallow, for specs* and *deep model: all the way down, for `==`, ordering and hashing*.
- The lamp dims, and the title card fades in on the paper.

---

## Corrections and additions

1. The page's `MyPair(a, b)` doesn't compile for a struct with named fields; it should be `MyPair { fst: a, snd: b }`.
2. All three TODOs are filled from the code: base views, `DeepModel`, and the `&'static` sizedness workaround.
3. `@` reaches through references and boxes by method-call dereferencing. There is no `View` for `&T`/`&mut T`. Use `(^v)@` for the final value.
4. `View` lives in `creusot_std::model` and comes with the prelude.
5. *(Additions.)*
   - No derive for `View`; `DeepModel` has one, with logical-order derives.
   - Views can be any mathematical object, possibly trusted.
   - `PartialEq::eq` and `binary_search` are specified through deep models.

## Open decisions

- **The title.** Alternatives: *What It Means, Not How It's Stored*; *At Sign*.
- **`Stack` (§3).** Whether to keep the invented example, or use only the page's `MyPair`. `Stack` makes the abstraction point; `MyPair` doesn't.
- **The trusted view (§6).** Whether to show its trust honestly as a risk, or present it only as "declared by a contract".
- **Pointer to another video (§9).** Whether to point at the video on representing types, or restate the fact in a single line, since each video stands alone.
