// Spoken forms: the script keeps written forms (shown in the storyboard); the voice gets these.
// Creusot -> Creu-zoh. No hyphens or underscores in spoken identifiers (they get read as "dash").
// tools/meta.mjs reverses them for captions.
export const SPOKEN = [
  [/\bNonZeroU32's\b/g, "non zero u thirty two's"], [/\bNonZeroU32\b/g, 'non zero u thirty two'],
  [/\bNonZero's\b/g, "non zero's"], [/\bNonZero\b/g, 'non zero'],
  [/\bSumTo10\b/g, 'sum to ten'], [/\binner_mut\b/g, 'inner mut'],
  [/\bu32\b/g, 'u thirty two'], [/\bi32s\b/g, 'i thirty twos'], [/\bi32\b/g, 'i thirty two'],
  [/\bCreusot's\b/g, "Creu-zoh's"], [/\bCreusot\b/g, 'Creu-zoh'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
