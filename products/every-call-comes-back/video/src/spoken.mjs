// Spoken forms: the script keeps written forms (shown in the storyboard); the voice gets these.
// Creusot -> Creu-zoh. No hyphens or underscores in spoken identifiers (they get read as "dash").
// tools/meta.mjs reverses them for captions.
export const SPOKEN = [
  [/\bu32\b/g, 'u thirty two'], [/\bi32's\b/g, "i thirty two's"], [/\bi32\b/g, 'i thirty two'],
  [/\bf1\b/g, 'f one'], [/\bf2\b/g, 'f two'], [/\bf3\b/g, 'f three'],
  [/\bCreusot's\b/g, "Creu-zoh's"], [/\bCreusot\b/g, 'Creu-zoh'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
