// Spoken forms: the script keeps written forms (shown in the storyboard); the voice gets these.
// The narration already says "star", "at sign", "final value" and "snapshot of" in words.
export const SPOKEN = [
  [/\bCreusot's\b/g, "Creu-zoh's"], [/\bCreusot\b/g, 'Creu-zoh'],
  [/\bPearlite\b/g, 'Purl-ite'],
  [/\bi32s\b/g, 'i thirty-twos'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
