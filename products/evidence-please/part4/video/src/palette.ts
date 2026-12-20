// Shared palette for the Rust series (chapters 6 and 7 onward). Built on the kit's C, which is the
// series palette (verified-rust kit colour set C). Copy unchanged into each project's src/; add new
// colours in a separate file.
import {C} from './kit';

export const R = {
  kw: C.violet,        // Rust keywords: enum, match, if, let, else, fn, impl, struct, pub, mod, use, …
  type: C.teal,        // types and variants: IpAddr, Option<i32>, Some, None, Coin::Penny
  val: C.gold,         // values and literals: numbers, chars, true/false
  str: '#e8d48a',      // string literals (a softer gold, so text reads apart from numbers)
  fn: C.blue,          // functions and macros: route, value_in_cents, println!
  life: C.orange,      // lifetimes: 'a, 'static
  attr: C.orange,      // attributes: #[test], #[derive(Debug)]
  comment: C.dim,      // // comments
  punct: '#cfd3dc',    // punctuation and operators
  ident: C.text,       // other identifiers
  err: C.red,          // compiler errors
  warn: C.gold,        // compiler warnings
  ok: C.green,         // successful runs
  note: C.blue,        // rustc's gutter, --> and secondary labels
  code: '#1b1e25',     // code card ground
  term: '#101216',     // terminal card ground (darker)
  termText: '#e6e2d8', // terminal output
};

/** Fallback chain for glyphs JetBrains Mono may lack. */
export const monoStack = (mono: string) => `${mono}, "Menlo", "Apple Symbols", monospace`;
