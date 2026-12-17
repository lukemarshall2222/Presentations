// Spoken forms: the script keeps written forms (shown in the storyboard); the voice gets these.
// No hyphens or underscores in spoken identifiers (they get read as "dash"). tools/meta.mjs reverses them for captions.
// Order matters: longer identifiers first.
export const SPOKEN = [
  [/\bGNAT_Extended_Ravenscar\b/g, 'G-nat extended Ravens-car'],
  [/\bRavenscar\b/g, 'Ravens-car'], [/\bJorvik\b/g, 'Your-vick'], [/\bGNAT\b/g, 'G-nat'], [/\bGCC\b/g, 'G C C'],
  [/\bAda 2022\b/g, 'Ada twenty twenty-two'],
  [/\bMax_Entry_Queue_Length\b/g, 'max entry queue length'], [/\bProgram_Error\b/g, 'program error'],
  [/\bAda\.Real_Time\b/g, 'Ada dot real time'], [/\bAda\.Calendar\b/g, 'Ada dot calendar'],
  [/\brun-time\b/g, 'run time'], [/\bif-expressions\b/g, 'if expressions'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
