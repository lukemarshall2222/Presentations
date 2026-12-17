// Spoken forms: the script keeps written forms (shown in the storyboard); the voice gets these.
// The Part 6 list, plus this video's terms (MIR, rustc, YAML, benchcomp, ICE, PR). Kani -> Kah-nee.
export const SPOKEN = [
  [/#\[kani::(\w+)(\([^)\]]*\))?\]/g, (m, a) => `the kani ${a.replace(/_/g, ' ')} attribute`],
  [/\bkani::(\w+)!/g, (m, a) => `kani ${a.replace(/_/g, ' ')}`],
  [/\bkani::(\w+)(::(\w+))?(\(\))?/g, (m, a, _, b) => `kani ${a.replace(/_/g, ' ')}${b ? ' ' + b.replace(/_/g, ' ') : ''}`],
  [/\bCBMC\b/g, 'C-B-M-C'], [/\bSAT\b/g, 'sat'], [/\bGOTO\b/g, 'go-to'],
  [/\bStableMIR\b/g, 'Stable M-I-R'], [/\bMIR\b/g, 'M-I-R'], [/\brustc\b/g, 'rust-C'], [/\bYAML\b/g, 'yammel'],
  [/\bbenchcomp\b/g, 'bench-comp'], [/\bICE\b/g, 'I-C-E'], [/\bPR\b/g, 'P-R'], [/\bCI\b/g, 'C-I'], [/\bDOT\b/g, 'dot'],
  [/\bKANI_LOG\b/g, 'Kah-nee log'], [/\brustfmt\b/g, 'rust-format'],
  [/\((true|false)\)/g, ' $1'],
  [/(^|\s)-Z\s/g, '$1dash Z '],
  [/\bu8\b/g, 'u-eight'], [/\bu32\b/g, 'u-thirty-two'], [/\busize\b/g, 'u-size'], [/\bNaN\b/g, 'nan'], [/\bABI\b/g, 'A-B-I'],
  [/\bassert!/g, 'assert'], [/\bunreachable!/g, 'unreachable'], [/\basm!/g, 'asm'],
  [/\b[Kk]ani\b/g, 'Kah-nee'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
