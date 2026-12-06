# Taken on Trust *(working title)*
### Trusted code in Creusot: what `#[trusted]` does, how a false contract spreads, the narrower forms, and keeping trust small

*An outline for a presentation of the "Trusted" section of the Creusot User Guide (`material/Creusot-guide.pdf`, page 39; the PDF is the dev version of the guide, printed 2026-12-05). The page is short: one sentence, one example (`the_answer`, calling a made-up `trusted_super_oracle`) and "TODO: trusted traits". Everything else here comes from the Creusot source at commit 4e12205 (read-only clone; nothing was installed, built or proved): the `trusted` macro in `creusot-std-proc`, `is_trusted_item` and `should_translate` in `creusot/`, the trait validation, the `trusted_code` lint, `creusot-std` itself, and the test suite (`tests/should_succeed/specification/trusted.rs` and its `.coma`, `syntax/05_annotations.rs`, `bug/2080.rs`, `should_fail/lints/trusted_code.rs`).*

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover, in the simplified Polylog style.
- **Standalone.** The video never says "the guide", "the documentation", "the tutorial" or names any section. It assumes a viewer who has seen a first Creusot proof (`requires`, `ensures`, `@`, `cargo creusot`, goals), and recaps that in one sentence.
- **Reviewed, not run.** Code on screen is real: from the test suite, from `creusot-std`, or the page's own example. The one Coma excerpt is the test suite's committed `.coma` output, lightly trimmed.
- **Mono rules carry over:** ⇒ never ⟹; 1/2 never ½.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 8 min, 15 frames, in 6 sections. |
| **Assumed audience** | A Rust programmer who has run a first Creusot proof. |
| **Thesis** | `#[trusted]` tells Creusot to generate no proof obligations for an item and to take its contract as given wherever it is used. That is how verified code reaches what can't be proved, but every trusted contract is an assumption: if it is false, proofs that rely on it prove false things. So keep trusted code small, find it with the lint, and test it. |
| **One-line answer** | `#[trusted]` = "don't check this, believe its contract": callers still prove its `requires`, and get its `ensures` for free. |

---

## 1. Cold open: something you can't prove *[context]*

**From the source:** a function from a crate not compiled by Creusot, with no contract, gets `requires(false)` (`specification.rs`: `ContractSource::ExternNoSpec`), and the `contractless_external_function` lint warns "calling external function `…` with no contract will yield an impossible precondition". `creusot-std` itself wraps code it can't verify, like thread spawning, in `#[trusted]` functions. Its doc for the attribute: "this is too hard to prove :(" and "These declarations are part of the trusted computing base (TCB)."

**How it plays:** a verified function (green) calls `oracle(…)` from another crate; the warning appears and the call's precondition turns into a rose `false`. Three cards for what can't be proved: code from crates without contracts, code Creusot can't model (threads), proofs too hard for now. Title: "Taken on Trust", subtitle "Trusted code in Creusot". Four stops: what it does · how a lie spreads · narrower trust · keeping it small.

---

## 2. What `#[trusted]` does *[Trusted: the example]*

**From the source:**
- The macro adds `#[creusot::decl::trusted]` (plus `#[allow(creusot::experimental)]`).
- `should_translate` returns false for a trusted item: no module of its own, so no goals.
- Callers still see its signature: in the caller's Coma, `lie` appears as `any [ return (result) -> {result = 10} … ]` (from `trusted.coma`): a black box whose result satisfies the `ensures`.
- Its `requires` are still checked at every call; its `ensures` are assumed after it.
- The body can call anything, including functions without contracts, because it isn't checked.

**Correction:** the page says trusted "lets Creusot trust the implementation and specs". Precisely: nothing about the item is proved, and its contract is assumed by everything that uses it; callers still have to meet its preconditions.

**How it plays:** the page's `the_answer` example, body dimmed "not checked", `ensures` green "assumed by callers". Then the Coma black box for `lie`, beside a caller's module with "no module for lie".

---

## 3. Where it can go *[filled in from the source]*

- **Functions and methods.**
- **Whole modules:** trust is inherited from a trusted parent module, function or closure (`is_trusted_item`; changelog: "placing it on a module marks all contained functions as trusted").
- **Logic functions:** a logic function's `ensures` becomes an axiom `<name>_spec` (`spec_axioms` in `backend/logic.rs`), normally proved in the function's own module; trusted, that module is never made, so the axiom stands unproved. Real example: `creusot-std`'s `View for Duration`: `#[trusted] #[logic(opaque)] #[ensures(result >= 0 && result <= secs_to_nanos(u64::MAX@) + 999_999_999)] fn view(self) -> Int { dead }`.
- **One assertion:** `#[trusted] proof_assert!(…)` is assumed, not checked (`check: !assertion.is_trusted, assume: true`). Test-suite example: `#[ensures(b)] pub fn assume(b: bool) { #[trusted] proof_assert! { b }; }`.

---

## 4. How a lie spreads *[filled in: test suite]*

- `#[trusted] #[ensures(result == 10u32)] pub fn lie() -> u32 { 5 // I'm evil }` and `#[ensures(result == 10u32)] pub fn victim_of_lie() -> u32 { lie() }`: the victim verifies (it is in `should_succeed`), yet returns 5.
- `#[trusted] mod foo` with two `#[ensures(false)]` functions: `innocent_victim`, which calls them, proves `result == 10u32` though it returns 5.
- **Pause beat 1:** "A trusted function promises `ensures(false)`. After calling it, what can the caller prove?" Answer: anything. The provers assume `false` from that point, and every goal after it holds.
- A false trusted `ensures` on a *logic* function is worse: it is an axiom, usable by any proof that mentions the function.

---

## 5. Narrower trust *[the page's TODO, filled in]*

- **Trusted traits.** A trait marked `#[trusted]` (in `creusot-std`, `Objective`) requires every impl to be `#[trusted]`; `Send` and `Sync` are treated the same way. Missing it: "Expected implementation of trait `Send` for `S` to be marked as `#[trusted]`". A trusted impl of an ordinary trait: "Cannot have trusted implementation of untrusted trait". Test `bug/2080.rs`: `#[trusted] mod m { unsafe impl Send for super::S {} }`.
- **Trusting one property.** `#[trusted(terminates)]` disables termination checking but allows calls from `#[check(terminates)]` functions; the item is *not* a trusted item, so its contract is still proved. `#[trusted(ghost)]` is the same for ghost code. Neither is allowed on logic functions. (`#[trusted(positive(T))]` for types is mentioned on screen only.)
- **Pause beat 2:** `#[trusted(terminates)] #[ensures(result@ == 0)] fn rose…` (test suite): is the `ensures` still checked? Answer: yes. Only termination is taken on trust.

---

## 6. Keeping it small, and outro

- **Find it:** the `creusot::trusted_code` lint (allowed by default) flags each use of `#[trusted]`. `#![deny(creusot::trusted_code)]` at the crate root turns them into errors; `#[allow(creusot::trusted_code)]` on an item accepts that one deliberately (`should_fail/lints/trusted_code.rs`).
- **Keep it thin:** `creusot-std`'s `thread::spawn` is a trusted wrapper whose body is one line around `std::thread::spawn`. Your proofs also rest on `creusot-std`'s trusted parts.
- **Test it:** a trusted function still runs as ordinary Rust, so a unit test can check its promise: `assert_eq!(lie(), 10)` fails at once.
- **Outro:** a tick now means "if everything trusted is right, the rest is right." Title card.

---

## Corrections and additions

1. Trusted means no proof obligations for the item, and its contract assumed by users; callers still prove its `requires` (the page: "trust the implementation and specs").
2. Trusted traits, the page's TODO: `#[trusted]` traits and `Send`/`Sync` need `#[trusted]` impls; a trusted impl of an untrusted trait is an error.
3. Trust is inherited from modules (and enclosing functions and closures).
4. On a logic function, the `ensures` becomes an unproved axiom.
5. `#[trusted] proof_assert!` is an assumption.
6. Narrower forms: `trusted(terminates)`, `trusted(ghost)`, `trusted(positive(…))`.
7. The `creusot::trusted_code` lint lists every use.

## Open decisions

- The title (alternatives: *Believe This Contract*; *The Trusted Few*).
- Whether to show the Coma black box at all, or describe it in words.
- Whether `trusted(ghost)` deserves more than a mention before ghost code is explained.
