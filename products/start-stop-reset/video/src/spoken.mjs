// Spoken forms: the script keeps written forms (shown in the storyboard); the voice gets these.
// No hyphens or underscores in spoken identifiers (they get read as "dash"). tools/meta.mjs reverses them for captions.
export const SPOKEN = [
  [/\bRavenSPARK's\b/g, "Raven spark's"], [/\bRavenSPARK\b/g, 'Raven spark'],
  [/\bRavenscar\b/g, 'Ravens-car'], [/\bSPARK's\b/g, "Spark's"], [/\bSPARK\b/g, 'Spark'],
  [/\bTuningData\b/g, 'tuning data'], [/\bTimingLoop\b/g, 'timing loop'],
  [/\bStartClock\b/g, 'start clock'], [/\bStopClock\b/g, 'stop clock'], [/\bResetClock\b/g, 'reset clock'],
  [/\bAddSecond\b/g, 'add second'], [/\bTimer\.Operate\b/g, 'timer dot operate'],
  [/\bSuspend_Until_True\b/g, 'suspend until true'], [/\bSet_True\b/g, 'set true'], [/\bSet_False\b/g, 'set false'],
  [/\bthirty-one\b/g, 'thirty one'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
