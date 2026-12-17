// No Ranking Yet's colour roles, built on the kit's C (assay office: brass and slate).
import {C} from './kit';

export const P = {
  spark: C.brass,     // SPARK and its rows
  rival: C.blue,      // the other tool in a head-to-head (Frama-C, C, TweetNaCl)
  rust: '#ee8a55',    // Rust
  ok: C.green,        // proved, within, verified
  bad: C.red,         // unproved, failure, rejected
  warn: C.amber,      // Coq, claims, caveats
  kw: C.violet,       // Ada keywords
  contract: C.gold,   // Pre / Post
  num: C.teal,        // numbers in code
  panel: '#0d0f13',   // code panels
  plate: '#2a2418',   // brass plate ground
};
export const GRADES = [
  {t: 'Stone', c: C.stone, d: 'valid SPARK'},
  {t: 'Bronze', c: C.bronze, d: 'data flows correctly'},
  {t: 'Silver', c: C.silver, d: 'no runtime errors'},
  {t: 'Gold', c: C.gold, d: 'key properties hold'},
  {t: 'Platinum', c: C.platinum, d: 'fully functionally correct'},
];

/** Fallback chain for glyphs JetBrains Mono may lack. */
export const monoStack = (mono: string) => `${mono}, "Menlo", "Apple Symbols", "STIX Two Math", monospace`;
