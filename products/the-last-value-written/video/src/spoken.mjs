// Spoken forms: the script keeps written forms (shown in the storyboard); the voice gets these.
// Creusot -> Creu-zoh; Why3, Seq, the integer and float types. The narration says "current value" and
// "final value" in words, so no *x / ^x forms are needed.
export const SPOKEN = [
  [/\bCreusot's\b/g, "Creu-zoh's"], [/\bCreusot\b/g, 'Creu-zoh'],
  [/\bWhy3's\b/g, "why three's"], [/\bWhy3\b/g, 'why three'],
  [/\bSeq\b/g, 'seek'], [/\bVec\b/g, 'vec'],
  [/\bu32\b/g, 'u-thirty-two'], [/\bi32\b/g, 'i-thirty-two'], [/\busize\b/g, 'u-size'],
  [/\bf64\b/g, 'f-sixty-four'], [/\bf32\b/g, 'f-thirty-two'],
  [/\bIEEE\b/g, 'I-triple-E'], [/\bb1\b/g, 'b-one'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
