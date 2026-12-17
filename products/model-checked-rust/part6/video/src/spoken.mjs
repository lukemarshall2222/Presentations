// Spoken forms: the script keeps written forms (shown in the storyboard); the voice gets these.
// The same list as kit/tools/gen-narr.mjs, plus Kani -> Kah-nee (eleven_v4 sometimes says "cunning").
export const SPOKEN = [
  [/#\[kani::(\w+)(\([^)\]]*\))?\]/g, (m, a) => `the kani ${a.replace(/_/g, ' ')} attribute`],
  [/\bkani::(\w+)!/g, (m, a) => `kani ${a.replace(/_/g, ' ')}`],
  [/\bkani::(\w+)(::(\w+))?(\(\))?/g, (m, a, _, b) => `kani ${a.replace(/_/g, ' ')}${b ? ' ' + b.replace(/_/g, ' ') : ''}`],
  [/\bCBMC\b/g, 'C-B-M-C'], [/\bUB\b/g, 'U-B'], [/\bSAT\b/g, 'sat'], [/\bSMT\b/g, 'S-M-T'], [/\bNP\b/g, 'N-P'],
  [/(^|\s)-Z\s/g, '$1dash Z '], [/\bI\/O\b/g, 'I-O'],
  [/\bu8\b/g, 'u-eight'], [/\bu16\b/g, 'u-sixteen'], [/\bu32\b/g, 'u-thirty-two'], [/\bu64\b/g, 'u-sixty-four'], [/\busize\b/g, 'u-size'],
  [/\bassert!/g, 'assert'], [/\bdebug_assert!/g, 'debug assert'],
  [/\b[Kk]ani\b/g, 'Kah-nee'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
