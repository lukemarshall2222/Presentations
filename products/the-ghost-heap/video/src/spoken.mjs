// Spoken forms: the script keeps written forms (shown in the storyboard and captions); the voice gets these.
// No hyphens or underscores reach the voice in identifiers: they get read as "dash".
export const SPOKEN = [
  [/\bCreusot's\b/g, "Creu-zoh's"], [/\bCreusot\b/g, 'Creu-zoh'],
  [/#\[check\(ghost\)\]/g, 'check ghost'],
  [/Ghost<T>/g, 'ghost of T'], [/Ghost<i32>/g, 'ghost of i thirty two'],
  [/\*g = 3/g, 'star g equals three'],
  [/\badd_one\b/g, 'add one'], [/\bPCell\b/g, 'P cell'], [/\bPerm\b/g, 'perm'],
  [/usize::MAX/g, 'you size max'],
  [/\bpush_ghost\b/g, 'push ghost'], [/\blen_ghost\b/g, 'len ghost'], [/\bpush_back\b/g, 'push back'],
  [/\blen\(\)/g, 'len'],
  [/\b(\d+)int\b/g, '$1 int'],
  [/\bi32s\b/g, 'i thirty twos'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
