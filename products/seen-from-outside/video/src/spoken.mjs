// Spoken forms: the script keeps written forms (shown in the storyboard); the voice gets these.
// The narration says "at sign", "final value" and "view type" in words, so no x@ / ^x / ViewTy forms are needed.
export const SPOKEN = [
  [/\bCreusot's\b/g, "Creu-zoh's"], [/\bCreusot\b/g, 'Creu-zoh'],
  [/\bSeq\b/g, 'seek'], [/\bVecDeque\b/g, 'vec deck'], [/\bVec's\b/g, "vec's"], [/\bVec\b/g, 'vec'],
  [/\bMyPair\b/g, 'my-pair'], [/\bNonZero\b/g, 'non-zero'], [/\bFooDeepModel\b/g, 'foo-deep-model'],
  [/\bPartialEq's\b/g, "partial-eq's"], [/\bHashMap\b/g, 'hash-map'], [/\bHashSet\b/g, 'hash-set'],
  [/\bsnoc\b/g, 'snock'],
  [/\bu32s\b/g, 'u-thirty-twos'], [/\bu32\b/g, 'u-thirty-two'], [/\bi32\b/g, 'i-thirty-two'], [/\bu8\b/g, 'u-eight'],
  [/\bi128\b/g, 'i-one-twenty-eight'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
