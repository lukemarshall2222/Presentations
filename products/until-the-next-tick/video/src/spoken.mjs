// Spoken forms: the script keeps written forms (shown in the storyboard); the voice gets these.
// No hyphens or underscores in spoken identifiers (they get read as "dash"). tools/meta.mjs reverses them for captions.
export const SPOKEN = [
  [/\bRavenSPARK's\b/g, "Raven spark's"], [/\bRavenSPARK\b/g, 'Raven spark'],
  [/\bRavenscar\b/g, 'Ravens-car'], [/\bSPARK\b/g, 'Spark'],
  [/\bSuspend_Until_True\b/g, 'suspend until true'], [/\bSet_True\b/g, 'set true'],
  [/\bLocalState\b/g, 'local state'], [/\bStartTask\b/g, 'start task'], [/\bP\.State\b/g, 'P dot state'],
  [/\bset-up\b/g, 'set up'], [/\bstart-up\b/g, 'start up'], [/\bpart-way\b/g, 'part way'], [/\breal-time\b/g, 'real time'],
  [/\bhand-written\b/g, 'hand written'], [/\bpackage-level\b/g, 'package level'], [/\btwenty-three\b/g, 'twenty three'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
