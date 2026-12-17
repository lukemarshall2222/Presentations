// Spoken forms: the script keeps written forms (shown in the storyboard); the voice gets these.
// Creusot -> Creu-zoh. No hyphens or underscores in spoken identifiers (they get read as "dash").
// Flags are spoken without their dashes, except the one-letter ones ("dash p"). tools/meta.mjs reverses them for captions.
export const SPOKEN = [
  [/--only=coma/g, 'only coma'], [/--only=prove/g, 'only prove'], [/--erasure-check/g, 'erasure check'],
  [/--ide-always/g, 'I D E always'], [/--why3session/g, 'why three session'], [/--why3find-arg/g, 'why three find arg'],
  [/--dry-run-why3find/g, 'dry run why three find'], [/--dry-run/g, 'dry run'], [/--no-cache/g, 'no cache'],
  [/--replay/g, 'replay'], [/--main/g, 'main'], [/--tests/g, 'tests'], [/--no-std/g, 'no std'],
  [/-Zbuild-std/g, 'build std'], [/(^|\s)-i\b/g, '$1dash i'], [/(^|\s)-j\b/g, '$1dash j'], [/(^|\s)-p\b/g, '$1dash p'],
  [/\bwhy3find\.json\b/g, 'why three find dot json'], [/\bmain\.rs\b/g, 'main dot r s'],
  [/\bcreusot-std\b/g, 'Creu-zoh std'], [/\bcargo creusot\b/g, 'cargo Creu-zoh'],
  [/\bWhy3\b/g, 'why three'], [/\bwhy3\b/g, 'why three'], [/\bIDE\b/g, 'I D E'],
  [/\bVec<\(\)>/g, 'vec of unit'], [/\bVec\b/g, 'vec'],
  [/\busize::MAX\b/g, 'u size max'], [/\busizes\b/g, 'u sizes'], [/\busize\b/g, 'u size'],
  [/\bdefault-members\b/g, 'default members'], [/\b32-bit\b/g, 'thirty two bit'], [/\b64-bit\b/g, 'sixty four bit'],
  [/\b4\.29\b/g, 'four point two nine'], [/\bzero-sized\b/g, 'zero sized'],
  [/\bCreusot's\b/g, "Creu-zoh's"], [/\bCreusot\b/g, 'Creu-zoh'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
