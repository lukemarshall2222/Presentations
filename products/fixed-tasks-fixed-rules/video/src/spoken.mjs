// Spoken forms: the script keeps written forms (shown in the storyboard and captions); the voice gets these.
// Ravenscar -> Ravens-car (respelt, as Creu-zoh was). No hyphens or underscores in spoken identifiers.
// tools/meta.mjs reverses them for captions.
export const SPOKEN = [
  [/\bRavenSPARK\b/g, 'Raven spark'], [/\bSPARK\b/g, 'Spark'],
  [/\bRavenscar\b/g, 'Ravens-car'],
  [/\bfrom 31 to 1\b/g, 'from thirty one to one'], [/\bceiling is 1\b/g, 'ceiling is one'], [/\b31\b/g, 'thirty one'],
  [/\bAda 2005\b/g, 'Ada two thousand and five'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
