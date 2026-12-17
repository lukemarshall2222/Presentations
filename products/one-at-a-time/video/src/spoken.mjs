// Spoken forms: the script keeps written forms (shown in the storyboard); the voice gets these.
// No hyphens or underscores in spoken identifiers (they get read as "dash"). tools/meta.mjs reverses them for captions.
// Order matters: longer identifiers first.
export const SPOKEN = [
  [/\bRavenSPARK's\b/g, "Raven spark's"], [/\bRavenSPARK\b/g, 'Raven spark'],
  [/\bRavenscar\b/g, 'Ravens-car'], [/\bSPARK's\b/g, "Spark's"], [/\bSPARK\b/g, 'Spark'],
  [/\bSClearAndPush\b/g, 'S clear and push'], [/\bClearAndPush\b/g, 'clear and push'],
  [/\bSPush\b/g, 'S push'], [/\bSPop\b/g, 'S pop'], [/\bNotEmpty\b/g, 'not empty'],
  [/\bGetDataWhenReady\b/g, 'get data when ready'], [/\bTheGuard\b/g, 'the guard'],
  [/\bTheStoredData\b/g, 'the stored data'], [/\bCallCount\b/g, 'call count'], [/\bIncBy\b/g, 'inc by'],
  [/\bQ\.PO\.Wait\b/g, 'Q dot P O dot wait'], [/\bPO\.Modify\b/g, 'P O dot modify'],
  [/\bPO\b/g, 'P O'], [/\bPT\b/g, 'P T'],
  [/\bstart-up\b/g, 'start up'], [/\bpackage-level\b/g, 'package level'], [/\brun-time\b/g, 'run time'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
