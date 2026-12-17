// Shared palette for the Aeneas pair (Step Until Stuck, Peel, Split, Lift). Built on the kit's C.
// Copy unchanged into each project's src/; add new colours in a separate file.
import {C} from './kit';

export const P = {
  code: C.text,        // generated Lean code
  kw: C.violet,        // Lean keywords (def, theorem, let, if, match, by, …)
  tactic: C.teal,      // tactics (step, unfold, split, scalar_tac, …)
  spec: C.gold,        // the spec's postcondition, ⦃ … ⦄
  type: C.slate,       // type names (U32, Result, Nat, …)
  num: C.amber,        // numerals and literals
  attr: C.green,       // attributes: @[step], attribute [local …]
  comment: C.dim,      // -- comments
  rust: '#ff8a4c',     // Rust code
  hyp: '#a9b4d4',      // hypotheses in the goal view (muted)
  goal: '#f6f8ff',     // goals in the goal view (bright)
  rule: '#4a5888',     // the goal view's thin rule
  ok: C.green,         // a closed goal's check
  bad: C.red,          // an error
  panel: '#0d1328',    // code and goal panels
};

/** Fallback chain for glyphs JetBrains Mono may lack (⦃ ⦄ ⟷ ⊢ ₁₂₃). */
export const monoStack = (mono: string) => `${mono}, "Menlo", "Apple Symbols", "STIX Two Math", monospace`;
