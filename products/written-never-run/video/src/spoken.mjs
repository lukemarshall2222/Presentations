// Spoken forms: the script keeps written forms (shown in the storyboard); the voice gets these.
// Creusot -> Creu-zoh, Pearlite -> Purl-ite, Seq -> seek, ==> -> implies. tools/meta.mjs reverses them for captions.
export const SPOKEN = [
  [/\bpearlite!/g, 'the Purl-ite macro'],
  [/\bproof_assert!/g, 'proof assert'], [/\bsnapshot!/g, 'snapshot'], [/\bprintln!/g, 'print-line'], [/\bvec!/g, 'vec'],
  [/\bv\.len\(\)@/g, 'v dot len, then its view'], [/\bv@\.len\(\)/g, "the length of v's view"], [/\bv\.len\(\)/g, 'v dot len'],
  [/\bVec::len\b/g, 'Vec len'],
  [/\bx@/g, "x's view"],
  [/==>/g, 'implies'], [/==/g, 'double equals'],
  [/\bPartialOrdLogic\b/g, 'Partial-Ord-Logic'], [/\bPartialOrd\b/g, 'Partial-Ord'], [/\bPartialEq\b/g, 'Partial-Eq'],
  [/\bCreusot's\b/g, "Creu-zoh's"], [/\bCreusot\b/g, 'Creu-zoh'], [/\bPearlite's\b/g, "Purl-ite's"], [/\bPearlite\b/g, 'Purl-ite'],
  [/\bu32\b/g, 'u-thirty-two'], [/\bi32\b/g, 'i-thirty-two'], [/\busize\b/g, 'u-size'], [/\bSeq\b/g, 'seek'],
  [/\bforall\b/g, 'for all'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
